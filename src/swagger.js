import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Recipe Store API',
      version: '1.0.0',
      description: 'A clean, modular API for registering, ordering, and paying for recipes.',
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server',
      },
      
    ],
  },
  // Path to the API docs (we will write these in our route files)
  apis: ['./src/modules/**/*.js'], 
};

export const swaggerSpec = swaggerJSDoc(options);