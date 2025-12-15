// src/utils/bcrypt.js
const bcrypt = require('bcrypt');

const createHash = (password) => {
  return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};

const isValidPassword = (password, userPassword) => {
  return bcrypt.compareSync(password, userPassword);
};

module.exports = {
  createHash,
  isValidPassword
};
