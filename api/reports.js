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

  try {
    const connection = await pool.getConnection();

    // Create reports table if not exists
    await connection.query(`
      CREATE TABLE IF NOT EXISTS reports (
        id INT AUTO_INCREMENT PRIMARY KEY,
        facultyName VARCHAR(255),
        className VARCHAR(255),
        weekOfReporting VARCHAR(255),
        dateOfLecture DATE,
        courseCode VARCHAR(255),
        lecturerName VARCHAR(255),
        actualStudentsPresent INT,
        totalRegisteredStudents INT,
        venue VARCHAR(255),
        scheduledTime VARCHAR(255),
        topicTaught TEXT,
        learningOutcomes TEXT,
        recommendations TEXT
      )
    `);

    // Check if table is empty
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM reports');
    if (rows[0].count === 0) {
      const sampleData = [
        ['Faculty of Science', 'CS101', 'Week 1', '2023-09-01', 'CS101', 'Dr. Smith', 25, 30, 'Room 101', '10:00 AM', 'Introduction to Programming', 'Understand basic concepts', 'Review more examples'],
        ['Faculty of Engineering', 'ME201', 'Week 2', '2023-09-08', 'ME201', 'Prof. Johnson', 20, 25, 'Lab 1', '2:00 PM', 'Thermodynamics Basics', 'Learn laws of thermodynamics', 'Practice problems'],
      ];
      for (const row of sampleData) {
        await connection.query(
          'INSERT INTO reports (facultyName, className, weekOfReporting, dateOfLecture, courseCode, lecturerName, actualStudentsPresent, totalRegisteredStudents, venue, scheduledTime, topicTaught, learningOutcomes, recommendations) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          row
        );
      }
    }

    // Query all reports
    const [reports] = await connection.query('SELECT * FROM reports');
    connection.release();

    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
