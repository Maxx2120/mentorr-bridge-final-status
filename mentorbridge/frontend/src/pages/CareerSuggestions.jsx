import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/Button';

const CareerSuggestions = () => {
    const location = useLocation();
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (!location.state) {
                // If no state, fetch all or generic
                try {
                     const response = await api.get('career/list');
                     setSuggestions(response.data);
                } catch (err) {
                    setError('Failed to fetch careers.');
                } finally {
                    setLoading(false);
                }
                return;
            }

            try {
                const response = await api.post('career/recommend', {
                    skills: location.state.skills,
                    interests: location.state.interests
                });
                setSuggestions(response.data);
            } catch (err) {
                setError('Failed to fetch suggestions.');
            } finally {
                setLoading(false);
            }
        };

        fetchSuggestions();
    }, [location.state]);

    if (loading) return <div className="text-center mt-10">Loading suggestions...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Recommended Careers</h1>

            {suggestions.length === 0 ? (
                <div className="text-center p-8 bg-white rounded shadow">
                    <p className="text-xl">No specific recommendations found. Try adding more skills or interests!</p>
                    <Link to="/dashboard">
                        <Button className="mt-4">Back to Dashboard</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {suggestions.map((career) => (
                        <div key={career.id} className="bg-white rounded-lg shadow-md p-6 flex flex-col h-full hover:shadow-lg transition-shadow">
                            <h2 className="text-2xl font-bold text-blue-600 mb-2">{career.title}</h2>
                            <p className="text-gray-700 mb-4 flex-grow">{career.description}</p>

                            <div className="mb-4">
                                <h4 className="font-semibold text-gray-800">Required Skills:</h4>
                                <p className="text-sm text-gray-600">{career.required_skills}</p>
                            </div>

                            <div className="mb-4">
                                <h4 className="font-semibold text-gray-800">Salary Range:</h4>
                                <p className="text-sm text-green-600 font-bold">{career.estimated_salary_range}</p>
                            </div>

                            <div className="mt-auto pt-4 border-t border-gray-100">
                                <h4 className="font-semibold text-gray-800 mb-1">Learning Roadmap:</h4>
                                <p className="text-sm text-gray-500">{career.recommended_learning_roadmap}</p>
                            </div>

                            <div className="mt-4">
                                <Link to="/mentors">
                                    <Button variant="secondary" className="w-full">Find Mentors</Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-8 text-center">
                <Link to="/dashboard">
                    <Button variant="outline">Update Profile</Button>
                </Link>
            </div>
        </div>
    );
};

export default CareerSuggestions;
