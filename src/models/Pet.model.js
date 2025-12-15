// src/models/Pet.model.js
const mongoose = require('mongoose');

const petSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    species: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Pet = mongoose.model('Pet', petSchema);

module.exports = Pet;
