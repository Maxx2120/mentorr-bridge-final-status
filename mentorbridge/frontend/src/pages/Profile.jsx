import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import api from '../services/api';

const Profile = () => {
    const { user, setUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                first_name: user.first_name || '',
                last_name: user.last_name || '',
                email: user.email || ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');

        try {
            // Assuming we had a PATCH endpoint for user updates, but for now we'll simulate or use what we have.
            // The UserProfileView is GET only. Let's assume for this exercise we can't update without adding logic to backend.
            // But I will add the logic to backend in the next steps if needed, or just display info.
            // Wait, the requirements said "Display user profile info". Editing is a bonus but good practice.
            // Let's stick to displaying for now if backend doesn't support PATCH.

            // To be safe and complete, I should update the UserProfileView to allow PATCH.
            // But first, let's just make it display nicely.

            setMessage("Profile update feature coming soon!");
        } catch (err) {
            setError("Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md mt-10">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">My Profile</h1>

            {message && <div className="bg-blue-50 text-blue-700 p-3 rounded-lg mb-4 text-sm font-medium border border-blue-100">{message}</div>}
            {error && <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-4 text-sm font-medium border border-red-100">{error}</div>}

            <div className="mb-6 flex items-center">
                <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold mr-6">
                    {user?.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h2 className="text-xl font-semibold">{user?.username}</h2>
                    <p className="text-gray-500">Student</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="First Name"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleChange}
                        disabled // Disabled until backend supports update
                    />
                    <Input
                        label="Last Name"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleChange}
                        disabled // Disabled until backend supports update
                    />
                </div>
                <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled // Disabled until backend supports update
                />

                <div className="mt-6 flex justify-end">
                    <Button type="button" variant="outline" onClick={() => window.history.back()}>Back</Button>
                    {/* <Button type="submit" className="ml-4" disabled={loading}>Save Changes</Button> */}
                </div>
            </form>
        </div>
    );
};

export default Profile;
