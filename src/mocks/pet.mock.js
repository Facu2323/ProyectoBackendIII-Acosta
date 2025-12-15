// src/mocks/pet.mock.js
const { faker } = require('@faker-js/faker');

const generateMockPets = (quantity = 1) => {
  const pets = [];

  for (let i = 0; i < quantity; i++) {
    pets.push({
      name: faker.animal.dog(),
      species: faker.helpers.arrayElement(['dog', 'cat', 'rabbit'])
    });
  }

  return pets;
};

module.exports = generateMockPets;
