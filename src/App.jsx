import React, { useState } from 'react';
import Login from './Login';
import LecturerForm from './LecturerForm';
import Settings from './Settings';
import Reports from './Reports';
import StudentDashboard from './StudentDashboard';
import ProgramLeaderDashboard from './ProgramLeaderDashboard';
import Monitoring from './Monitoring';
import './styles.css';

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('dashboard');

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setView('dashboard');
  };

  const renderDashboard = () => {
    switch (user.role) {
      case 'lecturer':
        if (view === 'settings') {
          return <Settings user={user} />;
        }
        return <LecturerForm user={user} />;
      case 'student':
        if (view === 'settings') {
          return <Settings user={user} />;
        }
        return <StudentDashboard />;
      case 'prl':
        if (view === 'settings') {
          return <Settings user={user} />;
        }
        return <Reports />;
      case 'pl':
        if (view === 'settings') {
          return <Settings user={user} />;
        }
        return <ProgramLeaderDashboard />;
      default:
        if (view === 'settings') {
          return <Settings user={user} />;
        }
        return <div><h2>Dashboard</h2><p>Role not recognized.</p></div>;
    }
  };

  return (
    <div className="container">
      <h1>LUCT Faculty Reporting Application</h1>
      {user ? (
        <div>
          <p>Welcome, {user.username} ({user.role})</p>
          <div className="nav-buttons">
            <button onClick={() => setView('dashboard')} className={`btn ${view === 'dashboard' ? 'btn-primary' : 'btn-outline-primary'}`}>Dashboard</button>
            <button onClick={() => setView('settings')} className={`btn ${view === 'settings' ? 'btn-primary' : 'btn-outline-primary'}`}>Settings</button>
            <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
          </div>
          {renderDashboard()}
        </div>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
