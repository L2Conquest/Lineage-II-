/**
 * Cloudflare Worker OTIMIZADO para Downloads R2 + Logs
 *
 * OTIMIZAÇÕES IMPLEMENTADAS:
 * ✅ Cache no Edge (CDN da Cloudflare) - arquivos ficam em servidores brasileiros após primeira requisição
 * ✅ Headers de cache agressivos (immutable para arquivos que não mudam)
 * ✅ Streaming de arquivos grandes (não carrega tudo na memória)
 * ✅ Suporte a Range requests (downloads resumíveis)
 * ✅ Tiered Caching (via headers)
 * ✅ Compressão automática (gzip/brotli)
 * ✅ CORS configurado para downloads
 * ✅ Geração dinâmica de UpdateInfo.xml
 * ✅ Suporte para servir logs do R2 (NOVO)
 *
 * ESTRUTURA SUPORTADA:
 * - Arquivos de instalação completa: jogofull/ no R2 (acessados via update/ na URL)
 * - Arquivos de atualização: update/ no R2 (acessados via update/ na URL)
 * - Arquivos do launcher: launcher/ no R2 (acessados via launcher/ na URL)
 * - Arquivos do link alternativo: link-alternativo/ no R2 (acessados via link-alternativo/ na URL) (NOVO)
 * - jogofull.xml: na raiz do R2 (jogo completo, acessado via /jogofull.xml)
 * - UpdateInfo.xml: GERADO DINAMICAMENTE pelo Worker (atualizações, acessado via /update/UpdateInfo.xml)
 * - Logs: Backup/{authbackup|gamebackup}/{MM-yyyy}/{DD-MM-yyyy}/logs/{arquivo}.log (NOVO)
 *
 * CONFIGURAÇÃO:
 * 1. Criar Worker no Cloudflare Dashboard
 * 2. Adicionar binding R2_BUCKET apontando para bucket "aegisfiles"
 * 3. Configurar domínio personalizado: downloads.l2aegis.com (ou outro subdomínio)
 * 4. Deploy do código
 *
 * PLANO GRATUITO:
 * - 100.000 requisições/dia grátis
 * - 10ms CPU time por requisição
 * - Cache ilimitado
 * - Sem custo de egress (bandwidth) quando usando domínio personalizado
 */

/**
 * Calculate CRC32 hash (compatible with C# implementation)
 * Polynomial: 0xEDB88320 (3988292384u)
 * Seed: 0xFFFFFFFF (uint.MaxValue)
 */
function calculateCRC32(buffer) {
  const polynomial = 0xedb88320;
  const seed = 0xffffffff;

  // Initialize table
  const table = [];
  for (let i = 0; i < 256; i++) {
    let crc = i;
    for (let j = 0; j < 8; j++) {
      crc = crc & 1 ? (crc >>> 1) ^ polynomial : crc >>> 1;
    }
    table[i] = crc;
  }

  // Calculate CRC32
  let hash = seed;
  for (let i = 0; i < buffer.length; i++) {
    hash = (hash >>> 8) ^ table[(hash ^ buffer[i]) & 0xff];
  }

  // Finalize
  hash = ~hash >>> 0;

  // Return as lowercase hex string (8 characters)
  return hash.toString(16).padStart(8, "0");
}

/**
 * Extract first file from ZIP buffer and return its content
 * Simple ZIP parser for Workers (no external dependencies)
 * Supports both stored (uncompressed) and deflated (compressed) files
 */
async function extractFirstFileFromZip(zipBuffer) {
  // Simple ZIP file structure:
  // - Local file header (30 bytes + filename + extra field)
  // - File data
  // - Central directory (at the end)

  console.log(
    `[ExtractZip] Iniciando extração do ZIP (${zipBuffer.length} bytes)`
  );

  // Find first local file header (usually at offset 0)
  let offset = 0;
  const localHeader = new DataView(
    zipBuffer.buffer,
    zipBuffer.byteOffset + offset,
    30
  );
  const localSignature = localHeader.getUint32(0, true);

  console.log(
    `[ExtractZip] Local file header signature: 0x${localSignature.toString(16)}`
  );

  if (localSignature !== 0x04034b50) {
    throw new Error(
      `Invalid ZIP local file header: expected 0x04034b50, got 0x${localSignature.toString(
        16
      )}`
    );
  }

  // Read file info
  const compressionMethod = localHeader.getUint16(8, true);
  const fileNameLength = localHeader.getUint16(26, true);
  const extraFieldLength = localHeader.getUint16(28, true);
  const compressedSize = localHeader.getUint32(18, true);
  const uncompressedSize = localHeader.getUint32(22, true);

  console.log(
    `[ExtractZip] Compression method: ${compressionMethod} (0=stored, 8=deflated)`
  );
  console.log(`[ExtractZip] File name length: ${fileNameLength}`);
  console.log(`[ExtractZip] Extra field length: ${extraFieldLength}`);
  console.log(`[ExtractZip] Compressed size: ${compressedSize} bytes`);
  console.log(`[ExtractZip] Uncompressed size: ${uncompressedSize} bytes`);

  // Read filename
  const fileNameBytes = zipBuffer.slice(30, 30 + fileNameLength);
  const fileName = new TextDecoder().decode(fileNameBytes);
  console.log(`[ExtractZip] File name: ${fileName}`);

  // Skip filename and extra field to get to file data
  const dataOffset = 30 + fileNameLength + extraFieldLength;

  // Extract file data
  const compressedData = zipBuffer.slice(
    dataOffset,
    dataOffset + compressedSize
  );

  console.log(
    `[ExtractZip] Data offset: ${dataOffset}, Compressed data length: ${compressedData.length}`
  );

  let fileData;
  let fileSize = uncompressedSize;

  if (compressionMethod === 0) {
    // Stored (uncompressed) - use data directly
    console.log(
      `[ExtractZip] Arquivo não comprimido (stored), usando dados diretamente`
    );
    fileData = compressedData;
  } else if (compressionMethod === 8) {
    // Deflated (compressed) - use DecompressionStream API (available in Workers)
    console.log(
      `[ExtractZip] Arquivo comprimido (deflated), descomprimindo...`
    );
    try {
      const stream = new DecompressionStream("deflate");
      const writer = stream.writable.getWriter();
      const reader = stream.readable.getReader();

      // Write compressed data
      await writer.write(compressedData);
      await writer.close();

      // Read decompressed data
      const chunks = [];
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
      }

      // Combine chunks
      let totalLength = 0;
      for (const chunk of chunks) {
        totalLength += chunk.length;
      }

      console.log(`[ExtractZip] Dados descomprimidos: ${totalLength} bytes`);

      fileData = new Uint8Array(totalLength);
      let offset = 0;
      for (const chunk of chunks) {
        fileData.set(chunk, offset);
        offset += chunk.length;
      }
    } catch (error) {
      console.error(`[ExtractZip] Erro ao descomprimir: ${error.message}`);
      throw new Error(`Erro ao descomprimir ZIP: ${error.message}`);
    }
  } else {
    throw new Error(
      `Método de compressão ZIP ${compressionMethod} não suportado (apenas stored/deflated)`
    );
  }

  console.log(
    `[ExtractZip] Extração concluída: ${fileSize} bytes (dados: ${fileData.length} bytes)`
  );

  return {
    data: fileData,
    size: fileSize,
  };
}

/**
 * Calculate CRC32 from R2 object (streaming, memory efficient)
 * If file is a ZIP, extracts first file and calculates hash of extracted content
 */
async function calculateCRC32FromR2(r2Object, isZip = false) {
  const polynomial = 0xedb88320;
  const seed = 0xffffffff;

  // Initialize table (reuse for efficiency)
  const table = [];
  for (let i = 0; i < 256; i++) {
    let crc = i;
    for (let j = 0; j < 8; j++) {
      crc = crc & 1 ? (crc >>> 1) ^ polynomial : crc >>> 1;
    }
    table[i] = crc;
  }

  let dataToHash;
  let extractedSize = r2Object.size;

  if (isZip) {
    // For ZIP files, extract first file and hash its content
    console.log(
      `[UpdateInfo] Arquivo é ZIP, extraindo conteúdo para calcular hash...`
    );

    // Read entire ZIP into buffer (ZIPs are usually small)
    const chunks = [];
    const reader = r2Object.body.getReader();

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }

    // Combine chunks
    let totalLength = 0;
    for (const chunk of chunks) {
      totalLength += chunk.length;
    }

    console.log(`[UpdateInfo] ZIP lido: ${totalLength} bytes`);

    const zipBuffer = new Uint8Array(totalLength);
    let offset = 0;
    for (const chunk of chunks) {
      zipBuffer.set(chunk, offset);
      offset += chunk.length;
    }

    // Extract first file from ZIP
    console.log(`[UpdateInfo] Extraindo primeiro arquivo do ZIP...`);
    const extracted = await extractFirstFileFromZip(zipBuffer);
    dataToHash = extracted.data;
    extractedSize = extracted.size;

    console.log(
      `[UpdateInfo] Arquivo extraído: ${extractedSize} bytes (dados: ${dataToHash.length} bytes)`
    );

    // Calculate hash of extracted content
    console.log(`[UpdateInfo] Calculando hash do conteúdo extraído...`);
  } else {
    // For non-ZIP files, hash directly
    console.log(
      `[UpdateInfo] Arquivo não é ZIP, calculando hash diretamente...`
    );
    dataToHash = r2Object.body;
  }

  // Calculate CRC32
  let hash = seed;

  // If dataToHash is a ReadableStream, read it
  if (dataToHash instanceof ReadableStream) {
    const reader = dataToHash.getReader();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        for (let i = 0; i < value.length; i++) {
          hash = (hash >>> 8) ^ table[(hash ^ value[i]) & 0xff];
        }
      }
    } finally {
      reader.releaseLock();
    }
  } else {
    // If it's already a Uint8Array
    for (let i = 0; i < dataToHash.length; i++) {
      hash = (hash >>> 8) ^ table[(hash ^ dataToHash[i]) & 0xff];
    }
  }

  // Finalize
  hash = ~hash >>> 0;

  const hashString = hash.toString(16).padStart(8, "0");

  console.log(
    `[UpdateInfo] Hash calculado: ${hashString}, Tamanho: ${extractedSize} bytes`
  );

  // Return as lowercase hex string (8 characters) and extracted size
  return {
    hash: hashString,
    size: extractedSize,
  };
}

/**
 * List all files in R2 with prefix
 */
async function listR2Files(r2Bucket, prefix = "update/") {
  const files = [];
  let cursor = undefined;

  do {
    const listResult = await r2Bucket.list({
      prefix: prefix,
      limit: 1000,
      cursor: cursor,
    });

    if (listResult.objects) {
      for (const obj of listResult.objects) {
        // Skip directory markers and UpdateInfo.xml itself
        if (!obj.key.endsWith("/") && !obj.key.endsWith("UpdateInfo.xml")) {
          files.push({
            key: obj.key,
            size: obj.size,
            uploaded: obj.uploaded,
          });
        }
      }
    }

    cursor = listResult.cursor;
  } while (cursor);

  return files;
}

/**
 * Build folder structure from file paths
 */
function buildFolderStructure(files) {
  const rootFolder = {
    Name: "update",
    Folders: [],
    Files: [],
  };

  // Group files by path
  const folderMap = new Map();

  for (const file of files) {
    // Remove update/ prefix and split path
    const pathWithoutPrefix = file.key.replace(/^update\//, "");
    const parts = pathWithoutPrefix.split("/");
    const fileName = parts.pop();
    const folderPath = parts.join("/");

    // Remove .zip extension from name (files are already zipped)
    const fileNameWithoutZip = fileName.endsWith(".zip")
      ? fileName.slice(0, -4)
      : fileName;

    // Create file model
    const fileModel = {
      Name: fileNameWithoutZip,
      Path: `update\\${folderPath || ""}`.replace(/\//g, "\\"),
      Size: file.size,
      Hash: file.hash,
      QuickUpdate: true,
      CheckHash: true,
      FileUpdates: [],
    };

    // Get or create folder
    if (!folderMap.has(folderPath)) {
      folderMap.set(folderPath, {
        Name: parts[parts.length - 1] || "",
        Folders: [],
        Files: [],
      });
    }

    folderMap.get(folderPath).Files.push(fileModel);
  }

  // Build nested folder structure
  const processedFolders = new Set();

  function getOrCreateFolder(pathParts, parent) {
    if (pathParts.length === 0) return parent;

    const folderName = pathParts[0];
    const remaining = pathParts.slice(1);
    const fullPath = pathParts.join("/");

    let folder = parent.Folders.find((f) => f.Name === folderName);
    if (!folder) {
      folder = {
        Name: folderName,
        Folders: [],
        Files: [],
      };
      parent.Folders.push(folder);
    }

    if (!processedFolders.has(fullPath)) {
      processedFolders.add(fullPath);
      // Add files for this folder
      const folderData = folderMap.get(fullPath);
      if (folderData) {
        folder.Files.push(...folderData.Files);
      }
    }

    return getOrCreateFolder(remaining, folder);
  }

  // Process all folders
  for (const [folderPath, folderData] of folderMap.entries()) {
    if (!folderPath) {
      // Files in root
      rootFolder.Files.push(...folderData.Files);
    } else {
      const pathParts = folderPath.split("/");
      getOrCreateFolder(pathParts, rootFolder);
    }
  }

  return rootFolder;
}

/**
 * Escape XML special characters
 */
function escapeXML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Generate folder XML
 */
function generateFolderXML(folder, indent) {
  const spaces = " ".repeat(indent);
  let xml = `${spaces}<Folder>\n`;

  xml += `${spaces}  <Name>${escapeXML(folder.Name)}</Name>\n`;

  if (folder.Folders && folder.Folders.length > 0) {
    xml += `${spaces}  <Folders>\n`;
    for (const subFolder of folder.Folders) {
      xml += generateFolderXML(subFolder, indent + 2);
    }
    xml += `${spaces}  </Folders>\n`;
  } else {
    xml += `${spaces}  <Folders />\n`;
  }

  if (folder.Files && folder.Files.length > 0) {
    xml += `${spaces}  <Files>\n`;
    for (const file of folder.Files) {
      xml += generateFileXML(file, indent + 2);
    }
    xml += `${spaces}  </Files>\n`;
  } else {
    xml += `${spaces}  <Files />\n`;
  }

  xml += `${spaces}</Folder>\n`;
  return xml;
}

/**
 * Generate file XML
 */
function generateFileXML(file, indent) {
  const spaces = " ".repeat(indent);
  let xml = `${spaces}<FileModel>\n`;
  xml += `${spaces}  <Name>${escapeXML(file.Name)}</Name>\n`;
  xml += `${spaces}  <Path>${escapeXML(file.Path)}</Path>\n`;
  xml += `${spaces}  <Size>${file.Size}</Size>\n`;
  xml += `${spaces}  <Hash>${file.Hash}</Hash>\n`;
  xml += `${spaces}  <QuickUpdate>${file.QuickUpdate}</QuickUpdate>\n`;
  xml += `${spaces}  <CheckHash>${file.CheckHash}</CheckHash>\n`;
  xml += `${spaces}  <FileUpdates />\n`;
  xml += `${spaces}</FileModel>\n`;
  return xml;
}

/**
 * Generate UpdateInfo.xml dynamically
 */
async function generateUpdateInfoXML(r2Bucket) {
  console.log("[UpdateInfo] Gerando UpdateInfo.xml dinamicamente...");

  // List all files in update/
  console.log("[UpdateInfo] Listando arquivos em update/...");
  const files = await listR2Files(r2Bucket, "update/");
  console.log(`[UpdateInfo] Encontrados ${files.length} arquivos`);

  if (files.length === 0) {
    throw new Error("Nenhum arquivo encontrado em update/");
  }

  // Calculate hashes for each file
  console.log("[UpdateInfo] Calculando hashes CRC32...");
  const filesWithHash = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    let r2Object = null;
    try {
      // Ignorar arquivo específico
      if (file.key.includes("L2EssenceCommunity.utx")) {
        console.log(`[UpdateInfo] Ignorando ${file.key}`);
        continue;
      }

      // Get file from R2
      r2Object = await r2Bucket.get(file.key);
      if (!r2Object) {
        console.warn(`[UpdateInfo] Arquivo não encontrado: ${file.key}`);
        continue;
      }

      // Check if file is a ZIP
      const isZip = file.key.endsWith(".zip");

      // Calculate hash (extracts ZIP if needed)
      const result = await calculateCRC32FromR2(r2Object, isZip);

      filesWithHash.push({
        key: file.key,
        size: result.size, // Use extracted size for ZIPs, original size for others
        hash: result.hash,
      });

      if ((i + 1) % 10 === 0) {
        console.log(
          `[UpdateInfo] Processados ${i + 1}/${files.length} arquivos...`
        );
      }
    } catch (error) {
      console.error(
        `[UpdateInfo] Erro ao processar ${file.key}: ${error.message}`
      );
      // Fallback: incluir mesmo com erro para não sumir do XML
      const fallbackHash = (r2Object?.httpEtag || r2Object?.etag || "00000000")
        .toString()
        .replace(/"/g, "");
      filesWithHash.push({
        key: file.key,
        size: file.size || r2Object?.size || 0,
        hash: fallbackHash,
      });
    }
  }

  console.log(
    `[UpdateInfo] Hashes calculados para ${filesWithHash.length} arquivos`
  );

  // Build folder structure
  console.log("[UpdateInfo] Construindo estrutura de pastas...");
  const folder = buildFolderStructure(filesWithHash);

  // Generate XML
  let xml = '<?xml version="1.0" encoding="utf-8"?>\n';
  xml +=
    '<UpdateInfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">\n';
  xml += "  <Version>0</Version>\n";
  xml += generateFolderXML(folder, 2);
  xml += "</UpdateInfo>";

  console.log("[UpdateInfo] XML gerado com sucesso");
  console.log(`[UpdateInfo] Total de arquivos no XML: ${filesWithHash.length}`);

  // Log primeiro arquivo para debug
  if (filesWithHash.length > 0) {
    const firstFile = filesWithHash[0];
    console.log(
      `[UpdateInfo] Exemplo - Arquivo: ${firstFile.key}, Hash: ${firstFile.hash}, Size: ${firstFile.size}`
    );
  }

  return xml;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Remover a barra inicial e decodificar a URL (converte %20 em espaços, etc)
    let key = decodeURIComponent(pathname.slice(1));
    // Normalizar acentuação para evitar diferença entre "atualizações" e "atualizacoes"
    key = key.replace(/^atualizações\//i, "atualizacoes/");

    // Se não houver chave, mostrar página inicial
    if (!key || key === "") {
      return new Response(
        `
        <!DOCTYPE html>
        <html>
        <head>
          <title>L2 Aegis - Downloads</title>
          <meta charset="UTF-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              max-width: 800px;
              margin: 50px auto;
              padding: 20px;
              background: #1a1a1a;
              color: #fff;
            }
            h1 { color: #4CAF50; margin-bottom: 10px; }
            h2 { margin: 0 0 20px 0; }
            .file-list {
              background: #2a2a2a;
              padding: 30px;
              border-radius: 12px;
              margin-top: 20px;
            }
            .download-card {
              background: #1e1e1e;
              border: 2px solid #333;
              border-radius: 8px;
              padding: 20px;
              margin-bottom: 20px;
              display: flex;
              align-items: center;
              gap: 20px;
              transition: border-color 0.3s;
            }
            .download-card:hover {
              border-color: #4CAF50;
            }
            .download-icon {
              font-size: 48px;
              min-width: 60px;
              text-align: center;
            }
            .download-info {
              flex: 1;
            }
            .download-info h3 {
              margin: 0 0 5px 0;
              color: #fff;
              font-size: 20px;
            }
            .download-info p {
              margin: 0 0 15px 0;
              color: #aaa;
              font-size: 14px;
            }
            .download-btn {
              display: inline-block;
              background: #4CAF50;
              color: #fff;
              padding: 10px 20px;
              border-radius: 5px;
              text-decoration: none;
              font-weight: bold;
              transition: background 0.3s;
              margin-bottom: 10px;
            }
            .download-btn:hover {
              background: #45a049;
              text-decoration: none;
            }
            .download-url {
              display: block;
              color: #888;
              font-size: 12px;
              font-family: monospace;
              margin-top: 5px;
              word-break: break-all;
            }
            a {
              color: #4CAF50;
              text-decoration: none;
            }
          </style>
        </head>
        <body>
          <h1>🎮 L2 Aegis - Download</h1>
          <div class="file-list">
            <h2 style="color: #4CAF50; margin-top: 0;">📥 Jogo Completo (Full Game)</h2>
            
            <div class="download-card">
              <div class="download-icon">🎮</div>
              <div class="download-info">
                <h3>Instalador Completo</h3>
                <p>Arquivo ZIP único com o cliente completo do L2 Aegis.</p>
                <a href="/fullgame/L2%20-%20Aegis.zip" class="download-btn">Baixar Jogo Completo</a>
                <span class="download-url">/fullgame/L2 - Aegis.zip</span>
              </div>
            </div>

            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #333;">
              <h3 style="color: #888; font-size: 14px;">ℹ️ Informações</h3>
              <p style="color: #888; font-size: 12px; margin: 5px 0;">
                Este worker atualmente serve apenas o arquivo de instalação completa em <code>fullgame/L2 - Aegis.zip</code>.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
        {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=300", // Cache da página inicial por 5 minutos
          },
        }
      );
    }

    // Servir manifest.json da pasta atualizacoes sem cache
    // URL esperada pelo launcher: /atualizacoes/manifest.json
    if (
      key === "atualizacoes/manifest.json" ||
      key === "update/manifest.json" ||
      key === "manifest.json"
    ) {
      try {
        const manifestObject = await env.R2_BUCKET.get("atualizacoes/manifest.json");
        if (manifestObject) {
          console.log("[Worker] Servindo atualizacoes/manifest.json do R2");
          return new Response(manifestObject.body, {
            headers: {
              "Content-Type": "application/json; charset=utf-8",
              "Cache-Control": "no-cache, no-store, must-revalidate",
              Pragma: "no-cache",
              Expires: "0",
              "Access-Control-Allow-Origin": "*",
            },
            cf: {
              cacheTtl: 0,
              cacheEverything: false,
              bypassCache: true,
            },
          });
        } else {
          console.log("[Worker] atualizacoes/manifest.json não encontrado no R2");
          return new Response("atualizacoes/manifest.json não encontrado", {
            status: 404,
            headers: {
              "Content-Type": "text/plain",
              "Cache-Control": "no-cache, no-store, must-revalidate",
            },
          });
        }
      } catch (error) {
        console.error(`[Worker] Erro ao servir manifest.json: ${error.message}`);
        return new Response(`Erro ao servir manifest.json: ${error.message}`, {
          status: 500,
          headers: {
            "Content-Type": "text/plain",
            "Cache-Control": "no-cache",
          },
        });
      }
    }

    // (Desativado) Geração dinâmica de UpdateInfo.xml
    if (false && (key === "update/UpdateInfo.xml" || key === "UpdateInfo.xml")) {
      // Sempre gerar dinamicamente e não usar cache do edge
      const urlObj = new URL(request.url);
      const forceRegenerate = urlObj.searchParams.get("nocache") === "1";

      try {
        // Gerar UpdateInfo.xml dinamicamente
        const xml = await generateUpdateInfoXML(env.R2_BUCKET);

        // Sempre devolver sem armazenar em cache
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            // impedir cache no edge e no cliente
            "Cache-Control": "no-cache, no-store, must-revalidate",
            Pragma: "no-cache",
            Expires: "0",
            "Access-Control-Allow-Origin": "*",
          },
          // instruções explícitas para CF não cachear
          cf: {
            cacheTtl: 0,
            cacheEverything: false,
            bypassCache: true,
          },
        });
      } catch (error) {
        console.error(`[UpdateInfo] Erro ao gerar XML: ${error.message}`);

        // Fallback: tentar buscar UpdateInfo.xml estático do R2
        const staticObject =
          (await env.R2_BUCKET.get("update/UpdateInfo.xml")) ||
          (await env.R2_BUCKET.get("UpdateInfo.xml"));

        if (staticObject) {
          console.log(
            "[UpdateInfo] Usando UpdateInfo.xml estático como fallback (sem cache)"
          );
          return new Response(staticObject.body, {
            headers: {
              "Content-Type": "application/xml; charset=utf-8",
              "Cache-Control": "no-cache, no-store, must-revalidate",
              Pragma: "no-cache",
              Expires: "0",
              "Access-Control-Allow-Origin": "*",
            },
            cf: {
              cacheTtl: 0,
              cacheEverything: false,
              bypassCache: true,
            },
          });
        }

        // Se não conseguir gerar nem encontrar estático, retornar erro
        return new Response(`Erro ao gerar UpdateInfo.xml: ${error.message}`, {
          status: 500,
          headers: {
            "Content-Type": "text/plain",
            "Cache-Control": "no-cache, no-store, must-revalidate",
            Pragma: "no-cache",
            Expires: "0",
          },
          cf: {
            cacheTtl: 0,
            cacheEverything: false,
            bypassCache: true,
          },
        });
      }
    }

    // 🚀 OTIMIZAÇÃO 1: Verificar cache do Edge primeiro
    const cache = caches.default;
    const cacheKey = new Request(url.toString(), request);
    const cachedResponse = await cache.match(cacheKey);

    if (cachedResponse) {
      console.log(`[Cache] Arquivo servido do cache: ${key}`);
      return cachedResponse;
    }

    let object = null;
    let actualKey = key;

    try {
      // Tentar chave principal e aliases comuns
      const candidateKeys = [key];
      if (key.startsWith("update/")) {
        candidateKeys.push(key.replace(/^update\//, "atualizacoes/"));
      }
      if (key.startsWith("atualizações/")) {
        candidateKeys.push(key.replace(/^atualizações\//, "atualizacoes/"));
      }

      for (const candidate of candidateKeys) {
        object = await env.R2_BUCKET.get(candidate);
        if (object) {
          actualKey = candidate;
          break;
        }
      }

      if (!object) {
        console.log(`[Worker] Arquivo não encontrado no R2: ${key}`);
        return new Response(`Arquivo não encontrado: ${key}`, {
          status: 404,
          headers: {
            "Content-Type": "text/plain",
            "Cache-Control": "public, max-age=60", // Cache 404 por 1 minuto
          },
        });
      }

      // 🚀 OTIMIZAÇÃO 2: Suporte a Range requests (downloads resumíveis)
      const range = request.headers.get("range");
      let response;
      let status = 200;
      let headers = {
        "Accept-Ranges": "bytes",
        "Content-Type":
          object.httpMetadata?.contentType || "application/octet-stream",
        ETag: object.httpEtag || `"${object.etag}"`,
        "Last-Modified":
          object.uploaded?.toUTCString() || new Date().toUTCString(),
      };

      // Determinar Content-Type baseado na extensão para logs
      if (actualKey.endsWith(".log")) {
        headers["Content-Type"] = "text/plain; charset=utf-8";
      }

      // Determinar se o arquivo deve ser cached como immutable
      const isImmutable =
        actualKey.endsWith(".zip") ||
        actualKey.endsWith(".ukx") ||
        actualKey.endsWith(".utx") ||
        actualKey.endsWith(".dat") ||
        actualKey.endsWith(".dll") ||
        actualKey.endsWith(".exe");

      if (isImmutable) {
        // Cache agressivo para arquivos que não mudam
        headers["Cache-Control"] = "public, max-age=31536000, immutable"; // 1 ano
      } else if (actualKey.startsWith("link-alternativo/")) {
        // Cache de 1 semana para arquivos do link alternativo (após primeira vez, fica em cache)
        headers["Cache-Control"] = "public, max-age=604800"; // 1 semana (7 dias)
      } else if (actualKey.startsWith("Backup/")) {
        // Cache moderado para logs e backups (podem mudar diariamente)
        headers["Cache-Control"] = "public, max-age=3600"; // 1 hora
      } else {
        // Cache moderado para XML e outros arquivos que podem mudar
        headers["Cache-Control"] = "public, max-age=3600"; // 1 hora
      }

      // Adicionar CORS para downloads
      headers["Access-Control-Allow-Origin"] = "*";
      headers["Access-Control-Allow-Methods"] = "GET, HEAD, OPTIONS";
      headers["Access-Control-Allow-Headers"] = "Range";

      // Suporte a Range requests
      if (range) {
        const [start, end] = range
          .replace(/bytes=/, "")
          .split("-")
          .map(Number);
        const fileSize = object.size;
        const startByte = start || 0;
        const endByte = end || fileSize - 1;
        const chunkSize = endByte - startByte + 1;

        // Validar range
        if (
          startByte >= fileSize ||
          endByte >= fileSize ||
          startByte > endByte
        ) {
          return new Response("Range Not Satisfiable", {
            status: 416,
            headers: {
              "Content-Range": `bytes */${fileSize}`,
            },
          });
        }

        // Buscar apenas o range solicitado
        const rangeObject = await env.R2_BUCKET.get(actualKey, {
          range: {
            offset: startByte,
            length: chunkSize,
          },
        });

        if (!rangeObject) {
          return new Response("Range Not Satisfiable", { status: 416 });
        }

        headers["Content-Range"] = `bytes ${startByte}-${endByte}/${fileSize}`;
        headers["Content-Length"] = chunkSize.toString();
        status = 206; // Partial Content

        response = new Response(rangeObject.body, {
          status,
          headers,
        });
      } else {
        // 🚀 OTIMIZAÇÃO 3: Streaming para arquivos grandes (não carrega tudo na memória)
        headers["Content-Length"] = object.size.toString();
        response = new Response(object.body, {
          status,
          headers,
        });
      }

      // 🚀 OTIMIZAÇÃO 4: Cachear a resposta no Edge
      ctx.waitUntil(cache.put(cacheKey, response.clone()));

      return response;
    } catch (error) {
      console.error(`[Worker] Erro ao processar requisição: ${error.message}`);
      return new Response(`Erro interno do servidor: ${error.message}`, {
        status: 500,
        headers: {
          "Content-Type": "text/plain",
          "Cache-Control": "no-cache",
        },
      });
    }
  },
};
