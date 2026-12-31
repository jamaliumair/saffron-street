import 'dotenv/config';
import mysql from 'mysql2/promise';

// A pool reuses connections and can reconnect after MySQL comes back online.
const db = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'foodhub',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 20,
  connectTimeout: 5000,
});
export default db;
