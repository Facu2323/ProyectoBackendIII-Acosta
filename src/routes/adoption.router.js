// src/routes/adoption.router.js
const express = require('express');
const router = express.Router();

const {
  getAdoptions,
  createAdoption
} = require('../controllers/adoption.controller');

router.get('/', getAdoptions);
router.post('/', createAdoption);

module.exports = router;
