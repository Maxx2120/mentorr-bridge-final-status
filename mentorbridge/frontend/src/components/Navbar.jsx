import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-white shadow-md p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-blue-600">Mentor Bridge</Link>
                <div className="flex gap-4 items-center">
                    {user ? (
                        <>
                            <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
                            <Link to="/mentors" className="text-gray-700 hover:text-blue-600">Mentors</Link>
                            <Link to="/profile" className="text-gray-700 hover:text-blue-600">Profile</Link>
                            <span className="text-gray-500 text-sm">Hi, {user.username}</span>
                            <button onClick={handleLogout} className="text-red-500 hover:text-red-700">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
                            <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Get Started</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
