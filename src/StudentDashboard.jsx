import React, { useState, useEffect } from 'react';

function StudentDashboard({ user }) {
  const [monitoringData, setMonitoringData] = useState(null);
  const [ratingData, setRatingData] = useState(null);
  const [monitoringError, setMonitoringError] = useState(null);
  const [ratingError, setRatingError] = useState(null);

  useEffect(() => {
    fetchMonitoringData();
    fetchRatingData();
  }, []);

  const fetchMonitoringData = async () => {
    try {
      const response = await fetch(`http://localhost:3001/student/monitoring?username=${user.username}`);
      if (!response.ok) throw new Error('Failed to fetch monitoring data');
      const data = await response.json();
      setMonitoringData(data);
      setMonitoringError(null);
    } catch (error) {
      console.error('Error fetching monitoring data:', error);
      setMonitoringError(error.message);
    }
  };

  const fetchRatingData = async () => {
    try {
      const response = await fetch(`http://localhost:3001/student/ratings?username=${user.username}`);
      if (!response.ok) throw new Error('Failed to fetch rating data');
      const data = await response.json();
      setRatingData(data);
      setRatingError(null);
    } catch (error) {
      console.error('Error fetching rating data:', error);
      setRatingError(error.message);
    }
  };

  return (
    <div>
      <h2>Student Dashboard</h2>
      <section>
        <h3>Monitoring</h3>
        {monitoringError && <p style={{color: 'red'}}>Error: {monitoringError}</p>}
        {!monitoringData && !monitoringError && <p>Loading monitoring data...</p>}
        {monitoringData && monitoringData.length === 0 && <p>No monitoring data available.</p>}
        {monitoringData && monitoringData.length > 0 && (
          <table border="1" cellPadding="5" cellSpacing="0">
            <thead>
              <tr>
                <th>Faculty Name</th>
                <th>Class Name</th>
                <th>Week of Reporting</th>
                <th>Date of Lecture</th>
                <th>Course Code</th>
                <th>Actual Students Present</th>
                <th>Total Registered Students</th>
                <th>Venue</th>
                <th>Scheduled Time</th>
                <th>Topic Taught</th>
              </tr>
            </thead>
            <tbody>
              {monitoringData.map((item, index) => (
                <tr key={index}>
                  <td>{item.facultyName}</td>
                  <td>{item.className}</td>
                  <td>{item.weekOfReporting}</td>
                  <td>{item.dateOfLecture}</td>
                  <td>{item.courseCode}</td>
                  <td>{item.actualStudentsPresent}</td>
                  <td>{item.totalRegisteredStudents}</td>
                  <td>{item.venue}</td>
                  <td>{item.scheduledTime}</td>
                  <td>{item.topicTaught}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      <section>
        <h3>Ratings</h3>
        {ratingError && <p style={{color: 'red'}}>Error: {ratingError}</p>}
        {!ratingData && !ratingError && <p>Loading rating data...</p>}
        {ratingData && ratingData.length === 0 && <p>No rating data available.</p>}
        {ratingData && ratingData.length > 0 && (
          <table border="1" cellPadding="5" cellSpacing="0">
            <thead>
              <tr>
                <th>Course Code</th>
                <th>Rating</th>
                <th>Feedback</th>
              </tr>
            </thead>
            <tbody>
              {ratingData.map((item, index) => (
                <tr key={index}>
                  <td>{item.courseCode}</td>
                  <td>{item.rating}</td>
                  <td>{item.feedback}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default StudentDashboard;
