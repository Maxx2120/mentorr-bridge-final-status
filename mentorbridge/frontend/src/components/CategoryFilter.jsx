import React, { useState } from 'react';
import { motion } from 'framer-motion';

const categories = ["All", "Technology", "Design", "Business", "AI"];

const CategoryFilter = ({ onSelect }) => {
    const [active, setActive] = useState("All");

    const handleClick = (category) => {
        setActive(category);
        if (onSelect) onSelect(category);
    };

    return (
        <div className="flex flex-wrap gap-3 py-4">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => handleClick(category)}
                    className={`
                        px-4 py-2 rounded-full text-sm font-medium border transition-colors duration-200
                        ${active === category
                            ? 'bg-gray-900 text-white border-gray-900'
                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'}
                    `}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

export default CategoryFilter;
