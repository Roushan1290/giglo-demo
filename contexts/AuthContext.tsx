'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    signup: (name: string, email: string, phone: string, password: string) => Promise<void>;
    logout: () => void;
    updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Load user from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('giglo_user');
        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
                setIsAuthenticated(true);
            } catch (error) {
                console.error('Failed to parse stored user:', error);
                localStorage.removeItem('giglo_user');
            }
        }
    }, []);

    const login = async (email: string, password: string) => {
        // Mock login - accept any credentials
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Create user from email
        const name = email.split('@')[0].split('.').map(n =>
            n.charAt(0).toUpperCase() + n.slice(1)
        ).join(' ');

        const mockUser: User = {
            id: `user_${Date.now()}`,
            name: name || 'Customer',
            email: email,
            phone: '+91 9876543210',
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=F59E0B&color=fff&size=200&bold=true`,
            location: {
                lat: 28.6369,
                lng: 77.1926,
                address: 'Old Rajinder Nagar',
                city: 'New Delhi',
                state: 'Delhi',
                pincode: '110060',
            },
            createdAt: new Date(),
            savedWorkers: [],
        };

        setUser(mockUser);
        setIsAuthenticated(true);
        localStorage.setItem('giglo_user', JSON.stringify(mockUser));
    };

    const signup = async (name: string, email: string, phone: string, password: string) => {
        // Mock signup - accept any data
        await new Promise((resolve) => setTimeout(resolve, 800));

        const newUser: User = {
            id: `user_${Date.now()}`,
            name,
            email,
            phone,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=F59E0B&color=fff&size=200&bold=true`,
            location: {
                lat: 28.6369,
                lng: 77.1926,
                address: 'Old Rajinder Nagar',
                city: 'New Delhi',
                state: 'Delhi',
                pincode: '110060',
            },
            createdAt: new Date(),
            savedWorkers: [],
        };

        setUser(newUser);
        setIsAuthenticated(true);
        localStorage.setItem('giglo_user', JSON.stringify(newUser));
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('giglo_user');
    };

    const updateUser = (updates: Partial<User>) => {
        if (user) {
            const updatedUser = { ...user, ...updates };
            setUser(updatedUser);
            localStorage.setItem('giglo_user', JSON.stringify(updatedUser));
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                login,
                signup,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
