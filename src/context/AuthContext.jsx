import { createContext, useContext, useState, useEffect } from 'react';

// Predefined mock users for demonstration
const MOCK_USERS = [
    { id: 1, name: 'Admin User', role: 'admin', email: 'admin@erp.com' },
    { id: 2, name: 'Sales Manager', role: 'sales', email: 'sales@erp.com' },
    { id: 3, name: 'HR Manager', role: 'hr', email: 'hr@erp.com' },
    { id: 4, name: 'Inventory Supervisor', role: 'inventory', email: 'inventory@erp.com' },
];

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing session on mount
        const storedUser = localStorage.getItem('erp_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (roleId) => {
        const selectedUser = MOCK_USERS.find(u => u.id === parseInt(roleId));
        if (selectedUser) {
            setUser(selectedUser);
            localStorage.setItem('erp_user', JSON.stringify(selectedUser));
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('erp_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading, MOCK_USERS }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
