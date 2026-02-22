import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import DashboardNavbar from '../components/DashboardNavbar';
import MentorScroll from '../components/MentorScroll';
import CategoryFilter from '../components/CategoryFilter';
import CareerCard from '../components/CareerCard';

const Dashboard = () => {
    const [careers, setCareers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        const fetchCareers = async () => {
            try {
                // Adjust URL if needed based on environment
                const response = await axios.get('http://localhost:8000/api/career/list');
                setCareers(response.data);
            } catch (error) {
                console.error("Error fetching careers:", error);
                // Mock data if fetch fails
                setCareers([]);
            } finally {
                setLoading(false);
            }
        };

        fetchCareers();
    }, []);

    const filterCareers = (category) => {
        if (category === 'All') return careers;

        const keywords = {
            'Technology': ['software', 'developer', 'coding', 'programming', 'cybersecurity', 'network', 'linux', 'data'],
            'Design': ['design', 'ui', 'ux', 'figma', 'creative'],
            'Business': ['business', 'marketing', 'seo', 'management', 'finance'],
            'AI': ['ai', 'machine learning', 'data scientist', 'intelligence', 'statistics']
        };

        const categoryKeywords = keywords[category] || [category.toLowerCase()];

        return careers.filter(c => {
            const text = `${c.title} ${c.description} ${c.required_skills}`.toLowerCase();
            return categoryKeywords.some(keyword => text.includes(keyword));
        });
    };

    const filteredCareers = filterCareers(selectedCategory);

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">
            <DashboardNavbar />

            <main className="container mx-auto px-4 py-8 space-y-12 max-w-7xl">

                {/* Top Mentor Section */}
                <section>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 pl-1">Top Rated Mentors</h2>
                        <MentorScroll />
                    </motion.div>
                </section>

                {/* Career Suggestion Section */}
                <section>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    >
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 pl-1">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">Career Suggestions</h2>
                                <p className="text-gray-500 mt-1">Explore paths tailored for you</p>
                            </div>
                            <CategoryFilter onSelect={setSelectedCategory} />
                        </div>

                        {loading ? (
                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="h-64 bg-gray-50 rounded-xl animate-pulse"></div>
                                ))}
                             </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredCareers.length > 0 ? (
                                    filteredCareers.map((career, index) => (
                                        <motion.div
                                            key={career.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.4, delay: index * 0.1 }}
                                        >
                                            <CareerCard career={career} />
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="col-span-full py-16 text-center text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                        <p>No careers found for "{selectedCategory}".</p>
                                        <button
                                            onClick={() => setSelectedCategory('All')}
                                            className="text-blue-600 font-medium mt-2 hover:underline"
                                        >
                                            View all careers
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </section>

            </main>
        </div>
    );
};

export default Dashboard;
