import mysql from 'mysql2/promise';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'school_management',
  port: process.env.DB_PORT || 3306,
};

export async function connectDB() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    console.log('Database connected successfully');
    return connection;
  } catch (error) {
    console.error('Database connection failed:', error);
    throw new Error(`Database connection failed: ${error.message}`);
  }
}

// Test connection function (optional)
export async function testConnection() {
  try {
    const connection = await connectDB();
    await connection.execute('SELECT 1');
    await connection.end();
    console.log('Database test connection successful');
    return true;
  } catch (error) {
    console.error('Database test connection failed:', error);
    return false;
  }
}