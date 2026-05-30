import { PrismaClient } from '@prisma/client';

async function testConnection() {
  const prisma = new PrismaClient();
  
  try {
    // Test the connection by querying the database version
    const result = await prisma.$queryRaw<[{ version: string }]>`SELECT version()`;
    console.log('✅ Database connection successful!');
    console.log('Database version:', result[0].version);
    
  } catch (error) {
    console.error('❌ Database connection failed:');
    console.error(error);
    
  } finally {
    await prisma.$disconnect();
  }
}

testConnection(); 