// src/hooks/useAuth.js

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// ✅ FIX: useAuth hook ko named export kar rahe hain
// Isse SidebarDashboard.jsx mein import { useAuth } sahi se kaam karega.
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
};
