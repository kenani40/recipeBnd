import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './swagger.js';
import authRoutes from './modules/auth/auth.routes.js'; 

const app = express();

// Standard Middlewares
app.use(express.json());

// Serve Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 2. Register Auth Module Routes
app.use('/api/v1/auth', authRoutes);

// Base route for sanity check
app.get('/', (req, res) => {
  res.send('Welcome to the Clean Recipe Store API! Go to /api-docs for documentation.');
});

export default app;