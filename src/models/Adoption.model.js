const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User'
    },
    petId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Pet'
    }
  },
  {
    timestamps: true
  }
);

const Adoption = mongoose.model('Adoption', adoptionSchema);

module.exports = Adoption;

