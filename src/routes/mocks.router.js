// src/routes/mocks.router.js
const express = require('express');
const router = express.Router();

const generateMockUsers = require('../mocks/user.mock');
const generateMockPets = require('../mocks/pet.mock');

const User = require('../models/User.model');
const Pet = require('../models/Pet.model');

/**
 * GET /api/mocks/mockingusers
 * Genera 50 usuarios mock (NO se guardan en DB)
 */
router.get('/mockingusers', (req, res) => {
  const users = generateMockUsers(50);
  res.json({
    status: 'success',
    payload: users
  });
});

/**
 * GET /api/mocks/mockingpets
 * Endpoint migrado
 */
router.get('/mockingpets', (req, res) => {
  const pets = generateMockPets(10);
  res.json({
    status: 'success',
    payload: pets
  });
});

/**
 * POST /api/mocks/generateData
 * Inserta users y pets en la DB
 */
router.post('/generateData', async (req, res) => {
  const { users = 0, pets = 0 } = req.body;

  try {
    const mockUsers = generateMockUsers(users);
    const mockPets = generateMockPets(pets);

    if (users > 0) await User.insertMany(mockUsers);
    if (pets > 0) await Pet.insertMany(mockPets);

    res.json({
      status: 'success',
      insertedUsers: users,
      insertedPets: pets
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

module.exports = router;
