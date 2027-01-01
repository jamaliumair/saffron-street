import 'dotenv/config';
import mysql from 'mysql2/promise';
import fs from 'node:fs';

const db = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'foodhub',

  ssl: process.env.DB_SSL === 'true'
    ? {
        ca: fs.readFileSync(
          new URL('./ca.pem', import.meta.url),
          'utf8'
        ),
        rejectUnauthorized: true,
      }
    : undefined,

  waitForConnections: true,
  connectionLimit: 3,
  queueLimit: 20,
  connectTimeout: 10000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

export default db;