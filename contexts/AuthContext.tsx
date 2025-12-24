import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    signup: (name: string, email: string, password: string, phone?: string) => Promise<boolean>;
    logout: () => void;
    updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Load user from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('uren_user');
        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
                setIsAuthenticated(true);
            } catch (error) {
                console.error('Failed to parse stored user:', error);
                localStorage.removeItem('uren_user');
            }
        }
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));

        // Check if user exists in localStorage
        const users = JSON.parse(localStorage.getItem('uren_users') || '[]');
        const foundUser = users.find((u: any) => u.email === email && u.password === password);

        if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            setIsAuthenticated(true);
            localStorage.setItem('uren_user', JSON.stringify(userWithoutPassword));
            return true;
        }

        return false;
    };

    const signup = async (name: string, email: string, password: string, phone?: string): Promise<boolean> => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('uren_users') || '[]');
        if (users.find((u: any) => u.email === email)) {
            return false; // User already exists
        }

        // Create new user
        const newUser: User = {
            id: `user_${Date.now()}`,
            name,
            email,
            phone,
            createdAt: new Date().toISOString(),
            farms: []
        };

        // Store with password (in real app, this would be hashed on backend)
        const userWithPassword = { ...newUser, password };
        users.push(userWithPassword);
        localStorage.setItem('uren_users', JSON.stringify(users));

        // Set as current user
        setUser(newUser);
        setIsAuthenticated(true);
        localStorage.setItem('uren_user', JSON.stringify(newUser));

        return true;
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('uren_user');
    };

    const updateUser = (updatedUser: User) => {
        setUser(updatedUser);
        localStorage.setItem('uren_user', JSON.stringify(updatedUser));

        // Also update in users array
        const users = JSON.parse(localStorage.getItem('uren_users') || '[]');
        const index = users.findIndex((u: any) => u.id === updatedUser.id);
        if (index !== -1) {
            users[index] = { ...users[index], ...updatedUser };
            localStorage.setItem('uren_users', JSON.stringify(users));
        }
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
};
