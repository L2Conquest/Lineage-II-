const validator = require("validator");

function sanitizeString(str) {
  if (typeof str !== "string") return "";
  return str.replace(/[\x00-\x1F\x7F]/g, "").trim();
}

function containsSQLiPattern(input) {
  if (!input || typeof input !== "string") return false;
  const suspicious = [
    /(\bUNION\b|\bSELECT\b|\bINSERT\b|\bDELETE\b|\bDROP\b|\bUPDATE\b)/i,
    /(--|#|\/\*|\*\/)/,
    /(\bOR\b\s+1=1|\bAND\b\s+1=1)/i,
    /(;)/,
  ];
  return suspicious.some((regex) => regex.test(input));
}

function validateEmail(email) {
  if (!email || typeof email !== "string") return { valid: false, error: "Email é obrigatório." };
  if (!validator.isEmail(email)) return { valid: false, error: "Email inválido." };
  return { valid: true };
}

function validateMasterPassword(password) {
  if (!password || typeof password !== "string") return { valid: false, error: "Senha é obrigatória." };
  if (password.length < 8) return { valid: false, error: "A senha deve ter pelo menos 8 caracteres." };
  if (password.length > 128) return { valid: false, error: "A senha deve ter no máximo 128 caracteres." };
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
    return { valid: false, error: "A senha deve conter letras maiúsculas, minúsculas e números." };
  }
  return { valid: true };
}

function validateGameLogin(login) {
  if (!login || typeof login !== "string") {
    return { valid: false, error: "Login é obrigatório." };
  }
  if (login.length < 3 || login.length > 16) {
    return { valid: false, error: "O login deve ter entre 3 e 16 caracteres." };
  }
  if (!/^[a-zA-Z0-9_-]+$/.test(login)) {
    return { valid: false, error: "O login deve conter apenas letras, números, _ ou -." };
  }
  return { valid: true };
}

function validatePositiveInteger(value, fieldName = "Valor", max = 1000) {
  const num = parseInt(value, 10);
  if (Number.isNaN(num) || num < 0) return { valid: false, error: `${fieldName} inválido.` };
  if (num > max) return { valid: false, error: `${fieldName} excede o limite.` };
  return { valid: true, value: num };
}

module.exports = {
  sanitizeString,
  containsSQLiPattern,
  validateEmail,
  validateMasterPassword,
  validateGameLogin,
  validatePositiveInteger,
};
