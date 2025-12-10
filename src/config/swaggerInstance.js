import swaggerJsdoc from 'swagger-jsdoc';
import { swaggerOptions } from './swagger.js';

/**
 * Generates the complete Swagger/OpenAPI specification
 * by combining the base configuration (swagger.js) with
 * JSDoc comments from route files
 */
const swaggerSpec = swaggerJsdoc(swaggerOptions);

export default swaggerSpec;
