import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { Navbar } from './components';
import EventList from './pages/Events/EventList';
import EventDetail from './pages/Events/EventDetail';
import VolunteerList from './pages/Volunteers/VolunteerList';
import './App.css';

function App() {
  return (
    <DataProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<EventList />} />
              <Route path="/events/:id" element={<EventDetail />} />
              <Route path="/volunteers" element={<VolunteerList />} />
            </Routes>
          </main>
        </div>
      </Router>
    </DataProvider>
  );
}

export default App;
