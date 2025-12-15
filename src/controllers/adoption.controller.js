const Adoption = require('../models/Adoption.model');

const getAdoptions = async (req, res) => {
  try {
    const adoptions = await Adoption.find();
    res.status(200).json({
      status: 'success',
      payload: adoptions
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      error: error.message
    });
  }
};

const createAdoption = async (req, res) => {
  try {
    const { userId, petId } = req.body;

    if (!userId || !petId) {
      return res.status(400).json({
        status: 'error',
        error: 'Missing data'
      });
    }

    const newAdoption = await Adoption.create({
      userId,
      petId
    });

    res.status(201).json({
      status: 'success',
      payload: newAdoption
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      error: error.message
    });
  }
};

module.exports = {
  getAdoptions,
  createAdoption
};

