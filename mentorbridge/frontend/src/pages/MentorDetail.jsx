import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/Button';

const MentorDetail = () => {
    const { id } = useParams();
    const [mentor, setMentor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMentor = async () => {
            try {
                const response = await api.get(`mentors/${id}/`);
                setMentor(response.data);
            } catch (err) {
                setError('Failed to fetch mentor details.');
            } finally {
                setLoading(false);
            }
        };

        fetchMentor();
    }, [id]);

    if (loading) return <div className="text-center mt-10">Loading mentor details...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
    if (!mentor) return <div className="text-center mt-10">Mentor not found.</div>;

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden mt-8">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white flex flex-col md:flex-row items-center">
                <div className="w-32 h-32 rounded-full bg-white text-blue-600 flex items-center justify-center text-4xl font-bold shadow-lg mb-4 md:mb-0 md:mr-8">
                    {mentor.name.charAt(0)}
                </div>
                <div className="text-center md:text-left">
                    <h1 className="text-4xl font-bold mb-2">{mentor.name}</h1>
                    <p className="text-xl opacity-90">{mentor.profession}</p>
                    <p className="mt-2 inline-block bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                        {mentor.experience} Experience
                    </p>
                </div>
            </div>

            <div className="p-8">
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">About Me</h3>
                    <p className="text-gray-700 leading-relaxed text-lg">
                        {mentor.bio || "No bio available."}
                    </p>
                </div>

                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">Skills & Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                        {mentor.skills.split(',').map((skill, index) => (
                            <span key={index} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">
                                {skill.trim()}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 mt-12 border-t pt-8">
                    <Button className="flex-1 text-lg py-3">Request Mentorship</Button>
                    <Button className="flex-1 text-lg py-3" variant="outline">Schedule a Call</Button>
                </div>

                <div className="mt-6 text-center">
                    <Link to="/mentors" className="text-gray-500 hover:text-blue-600">
                        &larr; Back to Mentors List
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default MentorDetail;
