import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    
    const getProfile = async () => {
        try {
            const response = await api.get('/users/profile');

            setUser(response.data.user);

        } catch (error) {
            console.error('Failed to fetch user profile:', error);

            localStorage.removeItem('token');
            setUser(null);

        } finally {
            setLoading(false);
        }
    };

   
    useEffect(() => {
        const token = localStorage.getItem('token');

        if (token) {
            getProfile();
        } else {
            setLoading(false);
        }
    }, []);

    
    const register = async (userData) => {

        const response = await api.post('/users/register', userData);

        return response.data;
    };

   
    const login = async (email, password) => {

        const response = await api.post('/users/login', {
            email,
            password,
        });

        const { token, user } = response.data;

        localStorage.setItem('token', token);

        setUser(user);

        return response.data;
    };

    
    const logout = () => {

        localStorage.removeItem('token');

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};


export const useAuth = () => {
    return useContext(AuthContext);
};