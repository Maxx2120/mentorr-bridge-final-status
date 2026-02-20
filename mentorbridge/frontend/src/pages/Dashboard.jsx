import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        interests: '',
        skills: '',
        education: '',
        careerGoals: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Navigate to suggestions page with the form data
        navigate('/suggestions', { state: { ...formData } });
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Student Dashboard</h1>
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-xl font-semibold mb-4">Welcome, {user?.username || 'Student'}!</h2>
                <p className="text-gray-600 mb-4">
                    Complete your profile to get personalized career recommendations.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Interests"
                            name="interests"
                            value={formData.interests}
                            onChange={handleChange}
                            placeholder="e.g. Coding, Design, Data Analysis"
                            required
                        />
                        <Input
                            label="Skills"
                            name="skills"
                            value={formData.skills}
                            onChange={handleChange}
                            placeholder="e.g. Python, React, Communication"
                            required
                        />
                        <Input
                            label="Education Level"
                            name="education"
                            value={formData.education}
                            onChange={handleChange}
                            placeholder="e.g. Bachelor's in CS, High School"
                        />
                         <Input
                            label="Career Goals"
                            name="careerGoals"
                            value={formData.careerGoals}
                            onChange={handleChange}
                            placeholder="e.g. Become a Senior Developer"
                        />
                    </div>
                    <div className="mt-6">
                        <Button type="submit" className="w-full md:w-auto">Get Career Suggestions</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Dashboard;
