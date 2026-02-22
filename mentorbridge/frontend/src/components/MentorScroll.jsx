import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import MentorCard from './MentorCard';

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const MentorScroll = () => {
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMentors = async () => {
            try {
                // Adjust URL if needed based on environment
                const response = await axios.get('http://localhost:8000/api/mentors/');
                setMentors(response.data);
            } catch (error) {
                console.error("Error fetching mentors:", error);
                // Fallback data if API fails or empty for demo
                setMentors([]);
            } finally {
                setLoading(false);
            }
        };

        fetchMentors();
    }, []);

    if (loading) {
        return (
            <div className="flex gap-6 overflow-hidden px-1 py-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="min-w-[200px] w-64 h-64 bg-gray-100 rounded-xl animate-pulse"></div>
                ))}
            </div>
        );
    }

    return (
        <div className="w-full overflow-x-auto pb-8 pt-2 hide-scrollbar">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="flex gap-6 px-1"
            >
                {mentors.map((mentor) => (
                    <MentorCard key={mentor.id} mentor={mentor} />
                ))}
            </motion.div>
        </div>
    );
};

export default MentorScroll;
