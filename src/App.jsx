import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import UploadCV from './pages/UploadCV';
import Rankings from './pages/Rankings';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
        <Routes>
          <Route path="/" element={<Navigate to="/auth" />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/job/:jobId/upload" element={<UploadCV />} />
          <Route path="/job/:jobId/rankings" element={<Rankings />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;