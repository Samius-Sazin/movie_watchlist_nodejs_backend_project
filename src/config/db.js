import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
// import { PrismaClient } from '@prisma/client';
import pkg from '@prisma/client';

const { PrismaClient } = pkg;

// Simple PrismaClient setup with optional adapter for Prisma v7
const connectionString = process.env.DATABASE_URL || '';
if (!connectionString) {
    console.warn('WARNING: DATABASE_URL not set in .env');
}


const logOptions = process.env.NODE_ENV === 'development'
    ? ['query', 'error', 'warn']
    : ['error'];

const adapter = new PrismaPg({ connectionString });


let prisma;
if (process.env.NODE_ENV === 'production') {
    prisma = new PrismaClient({ adapter, log: logOptions });
} else {
    // Prevent creating multiple clients during hot-reloads in development
    if (!globalThis.__prisma) {
        globalThis.__prisma = new PrismaClient({ adapter, log: logOptions });
    }
    prisma = globalThis.__prisma;
}



const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log('DB Connected to Prisma');
    } catch (error) {
        console.error('Database connection error:', error?.message ?? error);
        process.exit(1);
    }
};

const disconnectDB = async () => {
    try {
        await prisma.$disconnect();
        console.log('DB Disconnected from Prisma');
    } catch (error) {
        console.error('Database disconnection error:', error?.message ?? error);
    }
};

export { prisma, connectDB, disconnectDB };