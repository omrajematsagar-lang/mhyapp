import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function query(queryText: string, params?: unknown[]) {
  const client = await pool.connect();
  try {
    const result = await client.query(queryText, params);
    return result;
  } finally {
    client.release();
  }
}
