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
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const query = req.query.query;
  if (!query) {
    res.status(400).json({ error: 'Query parameter is required' });
    return;
  }

  try {
    const connection = await pool.getConnection();
    const sql = `SELECT * FROM reports WHERE facultyName LIKE ? OR className LIKE ? OR courseCode LIKE ? OR lecturerName LIKE ? OR topicTaught LIKE ?`;
    const params = Array(5).fill(`%${query}%`);
    const [rows] = await connection.query(sql, params);
    connection.release();
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
