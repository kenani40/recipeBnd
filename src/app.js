import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './swagger.js';

const app = express();

// Standard Middlewares
app.use(express.json());

// Serve Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Base route for sanity check
app.get('/', (req, res) => {
  res.send('Welcome to the Clean Recipe Store API! Go to /api-docs for documentation.');
});

export default app;