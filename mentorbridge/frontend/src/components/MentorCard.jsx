import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 }
};

const MentorCard = ({ mentor }) => {
    return (
        <motion.div
            variants={cardVariants}
            whileHover={{ y: -10, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm min-w-[200px] w-64 flex-shrink-0 cursor-pointer h-full flex flex-col"
        >
            <div className="h-40 w-full relative bg-gray-50">
                <img
                    src={mentor.profile_image || "https://via.placeholder.com/150"}
                    alt={mentor.name}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 truncate">{mentor.name}</h3>
                    <p className="text-sm text-gray-500 truncate">{mentor.profession}</p>
                </div>
                <div className="flex items-center mt-3 text-sm text-gray-600">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="font-bold text-gray-900 mr-1">{mentor.rating}</span>
                    <span className="mx-1 text-gray-300">•</span>
                    <span className="text-gray-500">{mentor.experience}</span>
                </div>
            </div>
        </motion.div>
    );
};

export default MentorCard;
