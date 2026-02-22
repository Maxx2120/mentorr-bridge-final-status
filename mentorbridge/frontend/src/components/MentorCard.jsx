import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 }
};

const MentorCard = ({ mentor }) => {
    const videoRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = () => {
        setIsHovered(true);
        if (videoRef.current) {
            videoRef.current.play().catch(error => {
                // Autoplay might be blocked, handle silently
            });
        }
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };

    return (
        <motion.div
            variants={cardVariants}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-xl shadow-lg min-w-[280px] w-72 h-[500px] flex-shrink-0 cursor-pointer group bg-gray-900 mx-2"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Background Image Layer */}
            <div className={`absolute inset-0 transition-opacity duration-500 ${isHovered && mentor.video_preview ? 'opacity-0' : 'opacity-100'}`}>
                <img
                    src={mentor.profile_image || "https://via.placeholder.com/150"}
                    alt={mentor.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Video Layer */}
            {mentor.video_preview && (
                <div className={`absolute inset-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                    <video
                        ref={videoRef}
                        src={mentor.video_preview}
                        className="w-full h-full object-cover"
                        muted
                        loop
                        playsInline
                    />
                </div>
            )}

            {/* Gradient Overlay Layer - Always visible for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none z-10" />

            {/* Details Layer (Bottom) - Different layer as requested */}
            <div className="absolute bottom-0 left-0 w-full p-6 text-white z-20 transform transition-transform duration-300 group-hover:translate-y-[-5px]">
                <h3 className="text-2xl font-bold truncate mb-1 drop-shadow-md">{mentor.name}</h3>
                <p className="text-base text-gray-200 truncate font-medium mb-3 drop-shadow-sm opacity-90">{mentor.profession}</p>

                <div className="flex items-center text-sm">
                    <div className="flex items-center bg-white/20 backdrop-blur-sm px-2 py-1 rounded-md">
                        <FaStar className="text-yellow-400 mr-1" />
                        <span className="font-bold text-white">{mentor.rating}</span>
                    </div>
                    <span className="mx-2 text-gray-400">•</span>
                    <span className="text-gray-200 font-light">{mentor.experience}</span>
                </div>
            </div>
        </motion.div>
    );
};

export default MentorCard;
