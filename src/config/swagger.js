export const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Movie Watchlist API',
            version: '1.0.0',
            description: 'A RESTful API for managing movies and personal watchlists',
            contact: {
                name: 'Your Name',
                email: 'your.email@example.com'
            }
        },
        servers: [
            process.env.NODE_ENV === 'production' ?
                {
                    // TODO: replace with your production URL
                    url: 'https://your-production-domain.com',
                    description: 'Production Server'
                } :
                {
                    url: 'http://localhost:5001',
                    description: 'Development Server'
                }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'JWT authorization header (format: Bearer <token>)'
                }
            },
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        name: { type: 'string' },
                        email: { type: 'string', format: 'email' },
                        createdAt: { type: 'string', format: 'date-time' }
                    },
                    required: ['id', 'name', 'email']
                },
                Movie: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        title: { type: 'string' },
                        overview: { type: 'string' },
                        releaseYear: { type: 'integer' },
                        genres: { type: 'array', items: { type: 'string' } },
                        runtime: { type: 'integer', nullable: true },
                        posterUrl: { type: 'string', nullable: true },
                        createdBy: { type: 'string', format: 'uuid' },
                        createdAt: { type: 'string', format: 'date-time' }
                    },
                    required: ['id', 'title', 'overview', 'releaseYear', 'createdBy']
                },
                WatchlistItem: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', format: 'uuid' },
                        userId: { type: 'string', format: 'uuid' },
                        movieId: { type: 'string', format: 'uuid' },
                        status: {
                            type: 'string',
                            enum: ['PLANNED', 'WATCHING', 'COMPLETED', 'DROPPED'],
                            default: 'PLANNED'
                        },
                        rating: { type: 'integer', minimum: 1, maximum: 10, nullable: true },
                        notes: { type: 'string', nullable: true },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' }
                    },
                    required: ['id', 'userId', 'movieId', 'status']
                },
                ErrorResponse: {
                    type: 'object',
                    properties: {
                        message: { type: 'string' },
                        status: { type: 'string' }
                    }
                }
            }
        },
        tags: [
            {
                name: 'Auth',
                description: 'Authentication endpoints (register, login)'
            },
            {
                name: 'Watchlist',
                description: 'Watchlist management endpoints'
            }
        ]
    },
    apis: ['./src/routes/*.js'] // Points to route files for endpoint documentation
};