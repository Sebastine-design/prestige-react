import React, { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';

function App() {
  const [page, setPage] = useState('login');

  function handleLogin() {
    setPage('dashboard');
  }

  function handleLogout() {
    localStorage.clear();
    setPage('login');
  }

  if (page === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  if (page === 'dashboard') {
    return <Dashboard onLogout={handleLogout} />;
  }
}

export default App;