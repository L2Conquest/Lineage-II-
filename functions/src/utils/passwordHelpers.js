const bcrypt = require("bcrypt");
const { whirlpool } = require("hash-wasm");

const SALT_ROUNDS = 12;

async function hashMasterPassword(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}

async function verifyMasterPassword(plain, hashed) {
  return bcrypt.compare(plain, hashed);
}

async function hashGamePassword(password) {
  const hash = await whirlpool(password);
  const bytes = Buffer.from(hash, "hex");
  return bytes.toString("base64");
}

async function verifyGamePassword(plain, hashed) {
  const plainHash = await hashGamePassword(plain);
  return plainHash === hashed;
}

module.exports = {
  hashMasterPassword,
  verifyMasterPassword,
  hashGamePassword,
  verifyGamePassword,
};
