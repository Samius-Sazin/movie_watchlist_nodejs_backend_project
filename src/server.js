import express from 'express'
import { config } from 'dotenv';
import { connectDB, disconnectDB } from './config/db.js';

// Import Routes
import movieRoutes from './routes/movieRoutes.js'
import authRoutes from './routes/authRoutes.js'



config();
connectDB();



const app = express();
// API Routes
app.use('/movies', movieRoutes);
app.use('/auth', authRoutes);


const PORT = 5001;
app.listen(PORT, () => {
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