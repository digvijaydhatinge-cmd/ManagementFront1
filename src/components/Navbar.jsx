import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🎓 SMS Portal</Link>
        <div className="collapse navbar-collapse justify-content-end">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item ms-lg-3">
              <Link className="btn btn-outline-info btn-sm" to="/login/student">Student Login</Link>
            </li>
            <li className="nav-item ms-2">
              <Link className="btn btn-primary btn-sm" to="/login/admin">Admin Login</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;