// src/mocks/user.mock.js
const { faker } = require('@faker-js/faker');
const { createHash } = require('../utils/bcrypt');

const generateMockUsers = (quantity = 1) => {
  const users = [];

  for (let i = 0; i < quantity; i++) {
    users.push({
      email: faker.internet.email(),
      password: createHash('coder123'),
      role: faker.helpers.arrayElement(['user', 'admin']),
      pets: []
    });
  }

  return users;
};

module.exports = generateMockUsers;
