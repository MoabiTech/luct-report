const mysql = require('mysql2/promise');
const ExcelJS = require('exceljs');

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
    const [results] = await connection.query('SELECT * FROM reports');
    connection.release();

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
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
