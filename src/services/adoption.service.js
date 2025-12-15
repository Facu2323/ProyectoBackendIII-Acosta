// src/services/adoption.service.js
const Adoption = require('../models/Adoption.model');

const getAllAdoptions = async () => {
  return Adoption.find();
};

const createAdoption = async (data) => {
  return Adoption.create(data);
};

module.exports = {
  getAllAdoptions,
  createAdoption
};
