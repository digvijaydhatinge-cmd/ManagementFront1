import React from 'react';
import { Routes, Route } from 'react-router-dom';

// CSS IMPORTS
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; 

// PAGE IMPORTS
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard'; // (Admission Form)
import AdminDashboard from './pages/AdminDashboard';     // (User Details Table)

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        
        {/* We use the same Login component for both roles */}
        <Route path="/login/student" element={<Login />} />
        <Route path="/login/admin" element={<Login />} />
        
        {/* DIFFERENT DASHBOARDS FOR DIFFERENT ROLES */}
        <Route path="/student-db" element={<StudentDashboard />} /> 
        <Route path="/admin-db" element={<AdminDashboard />} />     
      </Routes>
    </div>
  );
}

export default App;