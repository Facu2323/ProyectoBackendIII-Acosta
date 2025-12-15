// src/config/swagger.js
const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Backend III - API',
      version: '1.0.0',
      description: 'Documentación de la API - Módulo Users'
    },
    servers: [
      {
        url: 'http://localhost:8080',
        description: 'Servidor local'
      }
    ]
  },
  apis: ['./src/routes/users.router.js'] // SOLO users
};

const swaggerSpecs = swaggerJSDoc(options);

module.exports = swaggerSpecs;

