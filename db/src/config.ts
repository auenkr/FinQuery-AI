import dotenv from 'dotenv';
dotenv.config();

export const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:mysecretpassword@localhost:5432/researchdb';