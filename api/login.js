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

  const { username, password } = req.body;
  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required' });
    return;
  }

  try {
    const connection = await pool.getConnection();
    const sql = 'SELECT * FROM users WHERE username = ? AND password = ?';
    const [rows] = await connection.query(sql, [username, password]);
    connection.release();

    if (rows.length === 0) {
      res.status(401).json({ error: 'Invalid username or password' });
    } else {
      res.status(200).json({ user: rows[0] });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
