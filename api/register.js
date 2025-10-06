const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'moabi1608',
  database: 'luct_report',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { username, password, role } = req.body;
  if (!username || !password || !role) {
    res.status(400).json({ error: 'Username, password, and role are required' });
    return;
  }

  try {
    const connection = await pool.getConnection();

    // Create users table if not exists
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) UNIQUE,
        password VARCHAR(255),
        role VARCHAR(255)
      )
    `);

    // Check if username already exists
    const [rows] = await connection.query('SELECT * FROM users WHERE username = ?', [username]);
    if (rows.length > 0) {
      connection.release();
      res.status(409).json({ error: 'Username already exists' });
      return;
    }

    // Insert new user
    const [result] = await connection.query('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, password, role]);
    connection.release();

    res.status(201).json({ user: { id: result.insertId, username, role } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
