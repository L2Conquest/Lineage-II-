# L2 Aegis Site

Site institucional para o servidor de Lineage 2 Aegis 48x. Uma aplicação web moderna desenvolvida com React e TypeScript, apresentando informações sobre o servidor, comunidade e recursos disponíveis.

## 🚀 Tecnologias

Este projeto utiliza as seguintes tecnologias:

### Core
- **React 18.3.1** - Biblioteca JavaScript para construção de interfaces de usuário
- **TypeScript 5.5.3** - Superset do JavaScript com tipagem estática
- **Vite 5.4.0** - Build tool e dev server de alta performance

### Estilização
- **Tailwind CSS 3.4.0** - Framework CSS utility-first para design rápido
- **PostCSS 8.4.47** - Ferramenta para transformar CSS com plugins
- **Autoprefixer 10.4.20** - Plugin PostCSS para adicionar prefixos de vendor

### Desenvolvimento
- **ESLint 8.57.0** - Linter para identificar problemas no código
- **@typescript-eslint** - Plugins ESLint para TypeScript
- **@vitejs/plugin-react** - Plugin oficial do Vite para React

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior recomendada)
- **npm** (geralmente vem com o Node.js) ou **yarn**

## 🔧 Instalação

1. Clone o repositório ou navegue até a pasta do projeto:
```bash
cd l2-aegis-site
```

2. Instale as dependências:
```bash
npm install
```

## 🏃 Como Rodar o Projeto

### Modo de Desenvolvimento

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173` (ou outra porta se 5173 estiver ocupada).

O servidor de desenvolvimento do Vite oferece:
- Hot Module Replacement (HMR) - atualizações instantâneas sem recarregar a página
- Fast Refresh - preserva o estado do componente durante atualizações

### Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
```

Isso irá:
1. Compilar o TypeScript (`tsc`)
2. Fazer o build otimizado com Vite (`vite build`)

Os arquivos de produção serão gerados na pasta `dist/`.

### Preview da Build de Produção

Para visualizar a build de produção localmente antes de fazer deploy:

```bash
npm run preview
```

### Linting

Para verificar problemas no código:

```bash
npm run lint
```

## 📁 Estrutura do Projeto

```
l2-aegis-site/
├── public/                 # Arquivos estáticos (imagens, etc.)
│   ├── logo-aegis.png
│   ├── dwarf.png
│   └── ...
├── src/
│   ├── components/         # Componentes React
│   │   ├── Header.tsx      # Cabeçalho com navegação
│   │   ├── Hero.tsx        # Seção hero/banner principal
│   │   ├── Comunidade.tsx  # Seção de comunidade
│   │   └── InformacoesServidor.tsx  # Informações do servidor
│   ├── App.tsx             # Componente principal
│   ├── App.css             # Estilos globais do App
│   ├── index.css           # Estilos globais
│   ├── main.tsx            # Ponto de entrada da aplicação
│   └── vite-env.d.ts       # Tipos do Vite
├── index.html              # HTML principal
├── package.json            # Dependências e scripts
├── tsconfig.json           # Configuração TypeScript
├── vite.config.ts          # Configuração do Vite
├── tailwind.config.js      # Configuração do Tailwind CSS
└── postcss.config.js       # Configuração do PostCSS
```

## 🎨 Customização

### Cores do Tema

As cores personalizadas estão definidas em `tailwind.config.js`:

- **Gold**: `#C68F32` (dourado principal)
- **Gold Dark**: `#A67C2A` (dourado escuro)
- **Gold Light**: `#D9A852` (dourado claro)
- **Dark**: `#0a0a0a` (fundo escuro)
- **Dark-2**: `#1a1a1a` (fundo escuro secundário)
- **Dark-3**: `#2a2a2a` (fundo escuro terciário)

## 📝 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria a build de produção |
| `npm run preview` | Preview da build de produção |
| `npm run lint` | Executa o linter ESLint |

## 🌐 Deploy (Firebase Hosting)

O projeto está configurado para deploy no **Firebase Hosting**.

### Pré-requisitos

1. **Firebase CLI** instalado globalmente (evita erros de módulo no `node_modules` local):
   ```bash
   npm install -g firebase-tools
   ```
2. **Login** (uma vez):
   ```bash
   firebase login
   ```

### Comandos

- **Build + deploy:** `npm run deploy` (faz `npm run build` e em seguida `firebase deploy`)
- Ou manualmente: `npm run build` e depois `firebase deploy`

O site ficará em `https://l2aegis.web.app` (ou no domínio customizado configurado no Firebase).

### Outras opções de hospedagem

A pasta `dist/` também pode ser usada em: Vercel, Netlify, GitHub Pages, AWS S3, Cloudflare Pages.

## 📄 Licença

Este projeto é privado.

## 👥 Contribuindo

Este é um projeto privado. Para contribuições, entre em contato com os mantenedores do projeto.

---

Desenvolvido para L2 Aegis 48x Server
