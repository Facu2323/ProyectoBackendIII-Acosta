const express = require('express');
const swaggerUi = require('swagger-ui-express');

const mocksRouter = require('./routes/mocks.router');
const usersRouter = require('./routes/users.router');
const adoptionRouter = require('./routes/adoption.router');

const swaggerSpecs = require('./config/swagger');

const app = express();

/* Middlewares */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* Routes */
app.use('/api/mocks', mocksRouter);
app.use('/api/users', usersRouter);
app.use('/api/adoptions', adoptionRouter);

/* Swagger */
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

/* Health check */
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

module.exports = app;










