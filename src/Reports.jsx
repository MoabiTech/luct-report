import React, { useState, useEffect } from 'react';

function Reports() {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [search, setSearch] = useState({
    facultyName: '',
    courseCode: '',
    lecturerName: '',
    venue: ''
  });

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    filterReports();
  }, [reports, search]);

  const fetchReports = async () => {
    try {
      const response = await fetch('http://localhost:3001/reports');
      const data = await response.json();
      setReports(data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const filterReports = () => {
    const filtered = reports.filter(report =>
      report.facultyName.toLowerCase().includes(search.facultyName.toLowerCase()) &&
      report.courseCode.toLowerCase().includes(search.courseCode.toLowerCase()) &&
      report.lecturerName.toLowerCase().includes(search.lecturerName.toLowerCase()) &&
      report.venue.toLowerCase().includes(search.venue.toLowerCase())
    );
    setFilteredReports(filtered);
  };

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearch({ ...search, [name]: value });
  };

  const downloadExcel = async () => {
    try {
      const response = await fetch('http://localhost:3001/download-reports');
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'reports.xlsx';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      } else {
        alert('Error downloading reports');
      }
    } catch (error) {
      console.error('Error downloading:', error);
    }
  };

  return (
    <div className="reports-panel">
      <h2>Reports</h2>
      <div className="search-section mb-3">
        <div className="row">
          <div className="col-md-3">
            <input type="text" className="form-control" placeholder="Search Faculty Name" name="facultyName" value={search.facultyName} onChange={handleSearchChange} />
          </div>
          <div className="col-md-3">
            <input type="text" className="form-control" placeholder="Search Course Code" name="courseCode" value={search.courseCode} onChange={handleSearchChange} />
          </div>
          <div className="col-md-3">
            <input type="text" className="form-control" placeholder="Search Lecturer Name" name="lecturerName" value={search.lecturerName} onChange={handleSearchChange} />
          </div>
          <div className="col-md-3">
            <input type="text" className="form-control" placeholder="Search Venue" name="venue" value={search.venue} onChange={handleSearchChange} />
          </div>
        </div>
        <button className="btn btn-success mt-2" onClick={downloadExcel}>Download Excel</button>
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
          {filteredReports.map(report => (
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
