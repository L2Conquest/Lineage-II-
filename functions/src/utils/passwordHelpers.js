const bcrypt = require("bcrypt");

const SALT_ROUNDS = 12;

async function hashMasterPassword(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}

async function verifyMasterPassword(plain, hashed) {
  return bcrypt.compare(plain, hashed);
}

module.exports = {
  hashMasterPassword,
  verifyMasterPassword,
};
