import React from 'react';
import Calendar from './components/Calendar/Calendar';
import Sidebar from './components/Sidebar/Sidebar';
import './App.css';

function App() {
  return (
    <div className="app-layout">
      <nav className="sidebar">
        <Sidebar />
      </nav>
      <main className="main-content">
        <header className="app-header">
          <h1>Calendário</h1>
        </header>
        <div className="calendar-container">
          <Calendar />
        </div>
      </main>
    </div>
  );
}

export default App;