const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const ExcelJS = require('exceljs');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Database setup
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'moabi1608',
  database: 'luct_report'
};

async function initializeDatabase() {
  try {
    // Connect without database to create it if needed
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'moabi1608'
    });

    await connection.execute('CREATE DATABASE IF NOT EXISTS luct_report');
    await connection.end();

    // Now connect to the database
    const db = await mysql.createConnection(dbConfig);

    // Create tables
    await db.execute(`CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) UNIQUE,
      password VARCHAR(255),
      role VARCHAR(50)
    )`);

    await db.execute(`CREATE TABLE IF NOT EXISTS courses (
      id INT AUTO_INCREMENT PRIMARY KEY,
      courseCode VARCHAR(50) UNIQUE,
      courseName VARCHAR(255),
      totalStudents INT
    )`);

    await db.execute(`CREATE TABLE IF NOT EXISTS reports (
      id INT AUTO_INCREMENT PRIMARY KEY,
      facultyName VARCHAR(255),
      className VARCHAR(255),
      weekOfReporting VARCHAR(50),
      dateOfLecture DATE,
      courseCode VARCHAR(50),
      lecturerName VARCHAR(255),
      actualStudentsPresent INT,
      totalRegisteredStudents INT,
      venue VARCHAR(255),
      scheduledTime TIME,
      topicTaught TEXT,
      learningOutcomes TEXT,
      recommendations TEXT,
      FOREIGN KEY (courseCode) REFERENCES courses (courseCode)
    )`);

    // Insert sample data
    await db.execute(`INSERT IGNORE INTO courses (courseCode, courseName, totalStudents) VALUES ('CS101', 'Introduction to Computer Science', 50)`);
    await db.execute(`INSERT IGNORE INTO courses (courseCode, courseName, totalStudents) VALUES ('MATH201', 'Calculus II', 40)`);
    await db.execute(`INSERT IGNORE INTO courses (courseCode, courseName, totalStudents) VALUES ('ENG102', 'English Literature', 30)`);

    // Insert a test user for login testing
    await db.execute(`INSERT IGNORE INTO users (username, password, role) VALUES ('lecturer1', 'password1', 'lecturer')`);

    console.log('Database initialized successfully');
    return db;
  } catch (error) {
    console.error('Database initialization error:', error);
    process.exit(1);
  }
}

// Initialize database and start server
initializeDatabase().then((db) => {

  // Routes
  app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
      const [rows] = await db.execute('SELECT * FROM users WHERE username = ? AND password = ?', [username, password]);
      if (rows.length > 0) {
        res.json({ user: rows[0] });
      } else {
        res.status(401).json({ error: 'Invalid credentials' });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/register', async (req, res) => {
    const { username, password, role } = req.body;
    try {
      const [result] = await db.execute('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, password, role]);
      res.json({ id: result.insertId });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/change-password', async (req, res) => {
    const { username, currentPassword, newPassword } = req.body;
    try {
      const [rows] = await db.execute('SELECT * FROM users WHERE username = ? AND password = ?', [username, currentPassword]);
      if (rows.length > 0) {
        await db.execute('UPDATE users SET password = ? WHERE username = ?', [newPassword, username]);
        res.json({ message: 'Password updated successfully' });
      } else {
        res.status(401).json({ error: 'Current password is incorrect' });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get('/courses', async (req, res) => {
    try {
      const [rows] = await db.execute('SELECT * FROM courses');
      res.json(rows);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/courses', async (req, res) => {
    const { courseCode, courseName, totalStudents } = req.body;
    try {
      const [result] = await db.execute('INSERT INTO courses (courseCode, courseName, totalStudents) VALUES (?, ?, ?)', [courseCode, courseName, totalStudents]);
      res.json({ id: result.insertId });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/reports', async (req, res) => {
    const { facultyName, className, weekOfReporting, dateOfLecture, courseCode, lecturerName, actualStudentsPresent, totalRegisteredStudents, venue, scheduledTime, topicTaught, learningOutcomes, recommendations } = req.body;
    try {
      const [result] = await db.execute('INSERT INTO reports (facultyName, className, weekOfReporting, dateOfLecture, courseCode, lecturerName, actualStudentsPresent, totalRegisteredStudents, venue, scheduledTime, topicTaught, learningOutcomes, recommendations) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [facultyName, className, weekOfReporting, dateOfLecture, courseCode, lecturerName, actualStudentsPresent, totalRegisteredStudents, venue, scheduledTime, topicTaught, learningOutcomes, recommendations]);
      res.json({ id: result.insertId });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get('/reports', async (req, res) => {
    try {
      const [rows] = await db.execute('SELECT * FROM reports');
      res.json(rows);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get('/download-reports', async (req, res) => {
    try {
      const [rows] = await db.execute('SELECT * FROM reports');
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Reports');

      // Add headers
      worksheet.columns = [
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Faculty Name', key: 'facultyName', width: 20 },
        { header: 'Class Name', key: 'className', width: 20 },
        { header: 'Week of Reporting', key: 'weekOfReporting', width: 15 },
        { header: 'Date of Lecture', key: 'dateOfLecture', width: 15 },
        { header: 'Course Code', key: 'courseCode', width: 15 },
        { header: 'Lecturer Name', key: 'lecturerName', width: 20 },
        { header: 'Actual Students Present', key: 'actualStudentsPresent', width: 20 },
        { header: 'Total Registered Students', key: 'totalRegisteredStudents', width: 25 },
        { header: 'Venue', key: 'venue', width: 15 },
        { header: 'Scheduled Time', key: 'scheduledTime', width: 15 },
        { header: 'Topic Taught', key: 'topicTaught', width: 30 },
        { header: 'Learning Outcomes', key: 'learningOutcomes', width: 30 },
        { header: 'Recommendations', key: 'recommendations', width: 30 }
      ];

      // Add rows
      rows.forEach(row => {
        worksheet.addRow(row);
      });

      // Set response headers
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=reports.xlsx');

      // Write to response
      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get('/', (req, res) => {
    res.send('LUCT Reporting App Backend is running');
  });

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });

}).catch((error) => {
  console.error('Failed to initialize database:', error);
});
