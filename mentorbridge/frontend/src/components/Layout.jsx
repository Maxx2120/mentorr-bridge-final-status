import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Navbar />
            <main className="flex-grow container mx-auto p-4">
                <Outlet />
            </main>
            <footer className="bg-gray-800 text-white p-4 text-center mt-8">
                &copy; {new Date().getFullYear()} Mentor Bridge. All rights reserved.
            </footer>
        </div>
    );
};

export default Layout;
