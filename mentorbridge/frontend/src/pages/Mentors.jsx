import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/Button';

const Mentors = () => {
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMentors = async () => {
            try {
                const response = await api.get('mentors');
                setMentors(response.data);
            } catch (err) {
                setError('Failed to fetch mentors.');
            } finally {
                setLoading(false);
            }
        };

        fetchMentors();
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
    );

    if (error) return (
        <div className="text-center mt-10 p-4 bg-red-100 text-red-700 rounded shadow">
            {error}
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto px-4">
            <h1 className="text-3xl font-bold mb-8 text-gray-800 text-center">Meet Our Expert Mentors</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mentors.map((mentor) => (
                    <div key={mentor.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full border border-gray-100">
                        <div className="p-6 flex flex-col items-center text-center flex-grow">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-inner">
                                {mentor.name.charAt(0)}
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 mb-1">{mentor.name}</h2>
                            <p className="text-blue-600 font-medium mb-3">{mentor.profession}</p>

                            <div className="mb-4 w-full">
                                <div className="flex flex-wrap justify-center gap-2">
                                    {mentor.skills.split(',').slice(0, 3).map((skill, index) => (
                                        <span key={index} className="text-xs font-medium bg-blue-50 text-blue-700 px-2 py-1 rounded-full border border-blue-100">
                                            {skill.trim()}
                                        </span>
                                    ))}
                                    {mentor.skills.split(',').length > 3 && (
                                        <span className="text-xs font-medium bg-gray-50 text-gray-600 px-2 py-1 rounded-full border border-gray-100">
                                            +{mentor.skills.split(',').length - 3} more
                                        </span>
                                    )}
                                </div>
                            </div>

                            <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                                {mentor.bio || "Passionate about mentoring and guiding the next generation of professionals."}
                            </p>

                            <div className="w-full mt-auto pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                                <span>{mentor.experience} Exp.</span>
                                <Link to={`/mentors/${mentor.id}`}>
                                    <Button variant="outline" className="text-xs py-1 px-3">View Profile</Button>
                                </Link>
                            </div>
                        </div>
                        <div className="bg-gray-50 p-4 border-t border-gray-100">
                            <Link to={`/mentors/${mentor.id}`} className="block w-full">
                                <Button className="w-full justify-center">Connect Now</Button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {mentors.length === 0 && !loading && (
                <div className="text-center text-gray-500 mt-12">
                    No mentors found at the moment. Please check back later.
                </div>
            )}
        </div>
    );
};

export default Mentors;
