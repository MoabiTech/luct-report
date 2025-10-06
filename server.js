// Complete server.js for LUCT Reporting App
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const ExcelJS = require('exceljs');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'moabi1608',
  database: 'luct_report'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL database:', err.message);
    return;
  }
  console.log('Connected to MySQL database.');
  // Create reports table if it doesn't exist
  connection.query(`CREATE TABLE IF NOT EXISTS reports (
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
  )`, (err) => {
    if (err) {
      console.error('Error creating table:', err.message);
    } else {
      console.log('Reports table ready.');
      // Insert sample data if table is empty
      connection.query('SELECT COUNT(*) as count FROM reports', (err, results) => {
        if (err) {
          console.error('Error checking table:', err.message);
        } else if (results[0].count === 0) {
          const sampleData = [
            ['Faculty of Science', 'CS101', 'Week 1', '2023-09-01', 'CS101', 'Dr. Smith', 25, 30, 'Room 101', '10:00 AM', 'Introduction to Programming', 'Understand basic concepts', 'Review more examples'],
            ['Faculty of Engineering', 'ME201', 'Week 2', '2023-09-08', 'ME201', 'Prof. Johnson', 20, 25, 'Lab 1', '2:00 PM', 'Thermodynamics Basics', 'Learn laws of thermodynamics', 'Practice problems'],
          ];
          const sql = 'INSERT INTO reports (facultyName, className, weekOfReporting, dateOfLecture, courseCode, lecturerName, actualStudentsPresent, totalRegisteredStudents, venue, scheduledTime, topicTaught, learningOutcomes, recommendations) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
          sampleData.forEach(row => {
            connection.query(sql, row, (err) => {
              if (err) console.error('Error inserting sample data:', err.message);
            });
          });
          console.log('Sample data inserted.');
        }
      });
    }
  });
});

// API Endpoints
app.get('/reports', (req, res) => {
  const sql = 'SELECT * FROM reports';
  connection.query(sql, (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(results);
    }
  });
});

app.get('/reports/search', (req, res) => {
  const query = req.query.query;
  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }
  const sql = `SELECT * FROM reports WHERE facultyName LIKE ? OR className LIKE ? OR courseCode LIKE ? OR lecturerName LIKE ? OR topicTaught LIKE ?`;
  const params = Array(5).fill(`%${query}%`);
  connection.query(sql, params, (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(results);
    }
  });
});

app.get('/reports/download/excel', async (req, res) => {
  try {
    const sql = 'SELECT * FROM reports';
    connection.query(sql, async (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Reports');

      // Define columns
      worksheet.columns = [
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Faculty Name', key: 'facultyName', width: 30 },
        { header: 'Class Name', key: 'className', width: 20 },
        { header: 'Week Of Reporting', key: 'weekOfReporting', width: 20 },
        { header: 'Date Of Lecture', key: 'dateOfLecture', width: 15 },
        { header: 'Course Code', key: 'courseCode', width: 15 },
        { header: 'Lecturer Name', key: 'lecturerName', width: 25 },
        { header: 'Actual Students Present', key: 'actualStudentsPresent', width: 20 },
        { header: 'Total Registered Students', key: 'totalRegisteredStudents', width: 20 },
        { header: 'Venue', key: 'venue', width: 20 },
        { header: 'Scheduled Time', key: 'scheduledTime', width: 15 },
        { header: 'Topic Taught', key: 'topicTaught', width: 30 },
        { header: 'Learning Outcomes', key: 'learningOutcomes', width: 30 },
        { header: 'Recommendations', key: 'recommendations', width: 30 }
      ];

      // Add rows
      results.forEach(report => {
        worksheet.addRow(report);
      });

      // Set response headers
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=reports.xlsx');

      // Write to response
      await workbook.xlsx.write(res);
      res.end();
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
