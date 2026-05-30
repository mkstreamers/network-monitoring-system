"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
async function testConnection() {
    const prisma = new client_1.PrismaClient();
    try {
        // Test the connection by querying the database version
        const result = await prisma.$queryRaw `SELECT version()`;
        console.log('✅ Database connection successful!');
        console.log('Database version:', result[0].version);
    }
    catch (error) {
        console.error('❌ Database connection failed:');
        console.error(error);
    }
    finally {
        await prisma.$disconnect();
    }
}
testConnection();
