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
    // ⚙️ Add this components block to enable the "Authorize" button in Swagger
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token in the format: Bearer <token>',
        },
      },
    },
  },
  apis: ['./src/modules/**/*.js'], 
};

export const swaggerSpec = swaggerJSDoc(options);