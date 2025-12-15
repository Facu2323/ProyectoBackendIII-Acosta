module.exports = {
  faker: {
    person: {
      firstName: () => 'Test',
      lastName: () => 'User'
    },
    internet: {
      email: () => 'test@test.com'
    },
    animal: {
      dog: () => 'Firulais'
    }
  }
};