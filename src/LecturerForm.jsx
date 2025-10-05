import React, { useState, useEffect } from 'react';

function LecturerForm({ user }) {
  const [formData, setFormData] = useState({
    facultyName: '',
    className: '',
    weekOfReporting: '',
    dateOfLecture: '',
    courseName: '',
    courseCode: '',
    lecturerName: user ? user.username : '',
    actualStudentsPresent: '',
    totalRegisteredStudents: '',
    venue: '',
    scheduledTime: '',
    topicTaught: '',
    learningOutcomes: '',
    recommendations: ''
  });

  const [courses, setCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async (query = '') => {
    try {
      const url = query ? `http://localhost:3001/courses/search?query=${encodeURIComponent(query)}` : 'http://localhost:3001/courses';
      const response = await fetch(url);
      const data = await response.json();
      setCourses(data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    fetchCourses(query);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'courseCode') {
      const selectedCourse = courses.find(course => course.courseCode === value);
      if (selectedCourse) {
        setFormData(prev => ({
          ...prev,
          courseName: selectedCourse.courseName,
          totalRegisteredStudents: selectedCourse.totalStudents
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3001/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        alert('Report submitted successfully!');
        setFormData({
          facultyName: '',
          className: '',
          weekOfReporting: '',
          dateOfLecture: '',
          courseName: '',
          courseCode: '',
          lecturerName: user ? user.username : '',
          actualStudentsPresent: '',
          totalRegisteredStudents: '',
          venue: '',
          scheduledTime: '',
          topicTaught: '',
          learningOutcomes: '',
          recommendations: ''
        });
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="lecturer-form">
      <h2>Lecturer Reporting Form</h2>
      <div className="form-group">
        <label>Search Courses</label>
        <input type="text" value={searchQuery} onChange={handleSearchChange} placeholder="Search by course code or name" />
      </div>
      <div className="form-group">
        <label>Faculty Name</label>
        <input type="text" name="facultyName" value={formData.facultyName} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Class Name</label>
        <input type="text" name="className" value={formData.className} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Week of Reporting</label>
        <input type="text" name="weekOfReporting" value={formData.weekOfReporting} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Date of Lecture</label>
        <input type="date" name="dateOfLecture" value={formData.dateOfLecture} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Course Name</label>
        <input type="text" name="courseName" value={formData.courseName} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Course Code</label>
        <select name="courseCode" value={formData.courseCode} onChange={handleChange} required>
          <option value="">Select Course</option>
          {courses.map(course => (
            <option key={course.id} value={course.courseCode}>{course.courseCode}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Lecturer’s Name</label>
        <input type="text" name="lecturerName" value={formData.lecturerName} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Actual Number of Students Present</label>
        <input type="number" name="actualStudentsPresent" value={formData.actualStudentsPresent} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Total Number of Registered Students</label>
        <input type="number" name="totalRegisteredStudents" value={formData.totalRegisteredStudents} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Venue of the Class</label>
        <input type="text" name="venue" value={formData.venue} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Scheduled Lecture Time</label>
        <input type="time" name="scheduledTime" value={formData.scheduledTime} onChange={handleChange} required />
      </div>
      <div className="form-group">
        <label>Topic Taught</label>
        <textarea name="topicTaught" value={formData.topicTaught} onChange={handleChange} required></textarea>
      </div>
      <div className="form-group">
        <label>Learning Outcomes of the Topic</label>
        <textarea name="learningOutcomes" value={formData.learningOutcomes} onChange={handleChange} required></textarea>
      </div>
      <div className="form-group">
        <label>Lecturer’s Recommendations</label>
        <textarea name="recommendations" value={formData.recommendations} onChange={handleChange} required></textarea>
      </div>
      <button type="submit" className="btn btn-primary">Submit Report</button>
    </form>
  );
}

export default LecturerForm;
