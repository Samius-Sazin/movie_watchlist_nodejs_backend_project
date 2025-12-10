import express from 'express'
import { config } from 'dotenv';
import { connectDB, disconnectDB } from './config/db.js';

// swagger imports
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swaggerInstance.js';

// Import Routes
import authRoutes from './routes/authRoutes.js';
import watchlistRoutes from './routes/watchlistRoutes.js';



config();
connectDB();



const app = express();

// Body parsing middlewares (to parse the json data)
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // to support URL-encoded bodies

// // Swagger UI setup
// OpenAPI documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
        persistAuthorization: true,
        defaultModelsExpandDepth: 1
    }
}));

// Health check endpoint
app.get('/', (req, res) => {
    res.json({ message: 'Movie Watchlist API is running', docsUrl: 'http://localhost:5001/api-docs' });
});


// API Routes
app.use('/auth', authRoutes);
app.use('/watchlist', watchlistRoutes);


const PORT = 5001;
const server = app.listen(PORT, () => {
    console.log('Server running on PORT: ', PORT);
});

// handle Unhandled promise rejections (e.g., DB connection error  )
process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection: ", err);
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
    })
});

// handle Uncaught exceptions
process.on("uncaughtException", async (err) => {
    console.error("Uncaught Exception: ", err);
    await disconnectDB();
    process.exit(1);
});

// Gracefull shutdown
process.on("SIGTERM", async (error) => {
    console.log("SIGTERM received, shutting down gracefully");
    await disconnectDB();
    process.exit(0);
});