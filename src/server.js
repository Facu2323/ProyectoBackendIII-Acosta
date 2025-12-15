const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 8080;
const MONGO_URL =
  process.env.MONGO_URL || 'mongodb://localhost:27017/backend3';

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log('🟢 MongoDB conectado');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('🔴 Error conectando a MongoDB', error);
  });

