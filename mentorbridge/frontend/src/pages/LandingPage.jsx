import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const LandingPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
            <h1 className="text-5xl font-bold mb-6 text-gray-800">
                Mentor Bridge
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
                Find Your Perfect Career Path with Expert Guidance. Connect with mentors and discover opportunities tailored to your skills.
            </p>
            <div className="flex gap-4">
                <Link to="/register">
                    <Button variant="primary" className="text-lg px-8 py-3">Get Started</Button>
                </Link>
                <Link to="/login">
                    <Button variant="outline" className="text-lg px-8 py-3">Login</Button>
                </Link>
            </div>

            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl px-4">
                <div className="p-6 bg-white rounded-lg shadow-md">
                    <h3 className="text-xl font-bold mb-2">Discover Careers</h3>
                    <p className="text-gray-600">Get personalized career suggestions based on your interests and skills.</p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow-md">
                    <h3 className="text-xl font-bold mb-2">Find Mentors</h3>
                    <p className="text-gray-600">Connect with industry professionals who can guide you.</p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow-md">
                    <h3 className="text-xl font-bold mb-2">Build Roadmap</h3>
                    <p className="text-gray-600">Follow a structured learning path to achieve your career goals.</p>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
