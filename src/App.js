import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import logo from './images/logoTimedoor.png';
import Home from './pages/home';
import Activity from './pages/activity';
import About from './pages/aboutUs';
import Footer from './component/footer';
import CreateData from './pages/createData';
import ProtectedRoute from './component/ProtectedRoute';
import Login from './pages/login';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Sticky Responsive Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
          <div className="container">
            <NavLink className="navbar-brand" to="/">
              <img src={logo} alt="logotimedoor" height="56" width="190" />
            </NavLink>

            {/* Toggler */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Collapsible Navigation Links */}
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <NavLink 
                    className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold text-success' : ''}`}
                    to="/"
                  >
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold text-success' : ''}`}
                    to="/activity"
                  >
                    Activity
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold text-success' : ''}`}
                    to="/about"
                  >
                    About Us
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink 
                    className={({ isActive }) => `nav-link ${isActive ? 'active fw-bold text-success' : ''}`}
                    to="/create"
                  >
                    Create
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="flex-grow-1">
         <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/activity" element={<Activity />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/create"
          element={
            <ProtectedRoute>
              <CreateData />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
      </Routes>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
