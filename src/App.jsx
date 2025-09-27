import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

// Layout Components
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';

// Auth Components
import Login from './components/auth/Login.jsx';
import PrivateRoute from './components/auth/PrivateRoute.jsx';

// Page Components
import Home from './components/pages/Home.jsx';
import HealthCareCamp from './components/pages/HealthCareCamp.jsx';
import BloodDonation from './components/pages/BloodDonationPortal.jsx';
import BloodAvailability from './components/pages/BloodAvailability.jsx';

// Info Components
import About from './components/info/About.jsx';

function App() {
  // Check authentication on app load
  React.useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    console.log('App auth check:', { 
      hasToken: !!token,
      hasUser: !!user,
      userData: user ? JSON.parse(user) : null
    });
  }, []);

  return (
    <Router>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        
        {/* Protected routes */}
        <Route path="/healthcare-camp" element={<PrivateRoute element={<HealthCareCamp />} />} />
        <Route path="/blood-donation" element={<PrivateRoute element={<BloodDonation />} />} />
        <Route path="/about" element={<PrivateRoute element={<About />} />} />
        <Route path="/blood-availability" element={<PrivateRoute element={<BloodAvailability />} />} />
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;