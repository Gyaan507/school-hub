import { connectDB } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Connect to database
    const connection = await connectDB();

    // Fetch all schools
    const query = `
      SELECT id, name, address, city, state, contact, image, email_id, created_at
      FROM schools
      ORDER BY created_at DESC
    `;

    const [rows] = await connection.execute(query);
    await connection.end();

    res.status(200).json({
      success: true,
      schools: rows,
      count: rows.length
    });

  } catch (error) {
    console.error('Error fetching schools:', error);
    res.status(500).json({ 
      success: false,
      message: 'Internal server error' 
    });
  }
}