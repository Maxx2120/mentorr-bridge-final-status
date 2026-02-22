import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

const CareerCard = ({ career }) => {
    return (
        <motion.div
            whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.05)" }}
            transition={{ duration: 0.2 }}
            className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between h-full"
        >
            <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{career.title}</h3>
                <p className="text-gray-500 mb-6 line-clamp-3 text-sm leading-relaxed">
                    {career.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                    {career.required_skills.split(',').slice(0, 3).map((skill, index) => (
                        <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                            {skill.trim()}
                        </span>
                    ))}
                    {career.required_skills.split(',').length > 3 && (
                        <span className="text-xs text-gray-400 px-2 py-1">
                            +{career.required_skills.split(',').length - 3} more
                        </span>
                    )}
                </div>
            </div>

            <button className="flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group">
                View Roadmap
                <FaArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </button>
        </motion.div>
    );
};

export default CareerCard;
