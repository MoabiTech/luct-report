import React, { useState, useEffect } from 'react';

function Reports() {
  const [reports, setReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async (query = '') => {
    try {
      const url = query ? `http://localhost:3001/reports/search?query=${encodeURIComponent(query)}` : 'http://localhost:3001/reports';
      const response = await fetch(url);
      const data = await response.json();
      setReports(data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    fetchReports(query);
  };

  const handleDownload = () => {
    const url = 'http://localhost:3001/reports/download/excel';
    // Open the URL in a new tab to trigger download
    window.open(url, '_blank');
  };

  return (
    <div className="reports-panel">
      <h2>Reports</h2>
      <button onClick={handleDownload} className="btn btn-success mb-3">
        Download Reports (Excel)
      </button>
      <div className="form-group">
        <label>Search Reports</label>
        <input type="text" value={searchQuery} onChange={handleSearchChange} placeholder="Search reports by faculty, class, course, lecturer, or topic" />
      </div>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Faculty Name</th>
            <th>Class Name</th>
            <th>Week of Reporting</th>
            <th>Date of Lecture</th>
            <th>Course Code</th>
            <th>Lecturer Name</th>
            <th>Actual Students</th>
            <th>Total Registered</th>
            <th>Venue</th>
            <th>Scheduled Time</th>
            <th>Topic Taught</th>
            <th>Learning Outcomes</th>
            <th>Recommendations</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(report => (
            <tr key={report.id}>
              <td>{report.facultyName}</td>
              <td>{report.className}</td>
              <td>{report.weekOfReporting}</td>
              <td>{report.dateOfLecture}</td>
              <td>{report.courseCode}</td>
              <td>{report.lecturerName}</td>
              <td>{report.actualStudentsPresent}</td>
              <td>{report.totalRegisteredStudents}</td>
              <td>{report.venue}</td>
              <td>{report.scheduledTime}</td>
              <td>{report.topicTaught}</td>
              <td>{report.learningOutcomes}</td>
              <td>{report.recommendations}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Reports;
