import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaBell } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const DashboardNavbar = () => {
    const { user } = useAuth();

    return (
        <motion.nav
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm"
        >
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                {/* Left: Logo */}
                <div className="text-xl font-bold text-gray-900">
                    Mentor Bridge
                </div>

                {/* Center: Search Bar */}
                <div className="flex-1 max-w-md mx-4">
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <FaSearch />
                        </span>
                        <input
                            type="text"
                            placeholder="Search mentors, careers..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                        />
                    </div>
                </div>

                {/* Right: Notification & Profile */}
                <div className="flex items-center gap-4">
                    <button className="text-gray-500 hover:text-gray-700 transition-colors p-2 rounded-full hover:bg-gray-100">
                        <FaBell className="text-lg" />
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border border-gray-200">
                             {/* Use a placeholder if user doesn't have an image, or user's image if available */}
                            <img
                                src="https://randomuser.me/api/portraits/lego/1.jpg"
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <span className="text-sm font-medium text-gray-700 hidden sm:block">
                            {user?.username || 'User'}
                        </span>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
};

export default DashboardNavbar;
