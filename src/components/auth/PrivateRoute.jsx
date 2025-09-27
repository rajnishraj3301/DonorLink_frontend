import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ element }) => {
    // Check for token and basic validation
    const token = localStorage.getItem('auth');
    const user = localStorage.getItem('userInfo');
    
    // Verify both token and user data exist
    const isAuthenticated = !!token && !!user;
    
    console.log('PrivateRoute check:', { 
        hasToken: !!token,
        hasUser: !!user,
        isAuthenticated
    });

    return isAuthenticated ? element : <Navigate to="/login" />;
};

export default PrivateRoute;
