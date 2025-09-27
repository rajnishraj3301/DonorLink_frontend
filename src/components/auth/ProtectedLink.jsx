import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ProtectedLink = ({ to, children, className, onClick }) => {
  const navigate = useNavigate();
  
  const handleClick = (e) => {
    const token = localStorage.getItem('auth');
    
    if (!token) {
      e.preventDefault();
      navigate('/login');
      return;
    }
    
    if (onClick) {
      onClick(e);
    }
  };
  
  return (
    <Link to={to} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
};

export default ProtectedLink;