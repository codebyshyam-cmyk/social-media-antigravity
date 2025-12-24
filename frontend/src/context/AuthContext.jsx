import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkUserLoggedIn();
    }, []);

    const checkUserLoggedIn = async () => {
        const token = localStorage.getItem('access_token');
        if (token) {
            try {
                // Assuming we have an endpoint to get current user details
                // For now, we'll just decode the token or fetch user profile if endpoint exists
                // Let's assume GET /users/current/ or similar exists, or we just trust the token for now
                // Ideally: const response = await api.get('users/me/'); setUser(response.data);
                // Since we defined UserViewSet with get_queryset filtering by user, we can list users (which returns 1) or add a 'me' action.
                // For simplicity, let's just set a flag or try to fetch a profile.

                // Let's try to fetch the user list, which should return the current user
                const response = await api.get('users/');
                if (response.data && response.data.length > 0) {
                    setUser(response.data[0]);
                }
            } catch (error) {
                console.error("Auth check failed", error);
                localStorage.removeItem('access_token');
            }
        }
        setLoading(false);
    };

    const login = async (username, password) => {
        try {
            const response = await api.post('token/', { username, password });
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
            await checkUserLoggedIn();
            return true;
        } catch (error) {
            console.error("Login failed", error);
            throw error;
        }
    };

    const register = async (userData) => {
        try {
            await api.post('users/', userData);
            return true;
        } catch (error) {
            console.error("Registration failed", error);
            throw error;
        }
    }

    const logout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
