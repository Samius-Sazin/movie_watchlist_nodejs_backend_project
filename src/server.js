import express from 'express'
import { config } from 'dotenv';
import { connectDB, disconnectDB } from './config/db.js';

// Import Routes
import authRoutes from './routes/authRoutes.js';
import watchlistRoutes from './routes/watchlistRoutes.js';
import movieRoutes from './routes/movieRoutes.js';



config();
connectDB();



const app = express();

// Body parsing middlewares (to parse the json data)
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // to support URL-encoded bodies


// API Routes
app.use('/auth', authRoutes);
app.use('/watchlist', watchlistRoutes);
app.use('/movies', movieRoutes);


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