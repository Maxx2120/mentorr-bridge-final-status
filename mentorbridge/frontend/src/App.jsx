import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CareerSuggestions from './pages/CareerSuggestions';
import Mentors from './pages/Mentors';
import MentorDetail from './pages/MentorDetail';
import Profile from './pages/Profile';

const PrivateRoute = () => {
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;

    return user ? <Outlet /> : <Navigate to="/login" />;
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Routes using the standard Layout */}
                    <Route element={<Layout />}>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />

                        <Route element={<PrivateRoute />}>
                            {/* Dashboard is moved out to have its own layout */}
                            {/* <Route path="/dashboard" element={<Dashboard />} /> */}
                            <Route path="/suggestions" element={<CareerSuggestions />} />
                            <Route path="/mentors" element={<Mentors />} />
                            <Route path="/mentors/:id" element={<MentorDetail />} />
                            <Route path="/profile" element={<Profile />} />
                        </Route>
                    </Route>

                    {/* Dashboard Route - Standalone (Custom Navbar) */}
                    <Route element={<PrivateRoute />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                    </Route>
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
