import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, User } from 'lucide-react';
import './LoginPage.css';

export default function LoginPage() {
    const [selectedRole, setSelectedRole] = useState('');
    const [error, setError] = useState('');
    const { login, MOCK_USERS } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (!selectedRole) {
            setError('Please select a role to login.');
            return;
        }

        const success = login(selectedRole);
        if (success) {
            navigate('/');
        } else {
            setError('Invalid login selection.');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <div className="login-logo">
                        <div className="logo-icon-large">E</div>
                    </div>
                    <h1 className="login-title">Welcome to ERP Nexus</h1>
                    <p className="login-subtitle">Sign in to access your personalized workspace</p>
                </div>

                <form onSubmit={handleLogin} className="login-form">
                    {error && <div className="login-error">{error}</div>}

                    <div className="form-group">
                        <label htmlFor="role-select" className="form-label">
                            <User size={16} />
                            Login As
                        </label>
                        <select
                            id="role-select"
                            value={selectedRole}
                            onChange={(e) => {
                                setSelectedRole(e.target.value);
                                setError('');
                            }}
                            className="form-select"
                        >
                            <option value="" disabled>Select a role...</option>
                            {MOCK_USERS.map(user => (
                                <option key={user.id} value={user.id}>
                                    {user.name} ({user.role.toUpperCase()})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <Lock size={16} />
                            Password
                        </label>
                        <input
                            type="password"
                            value="********"
                            disabled
                            className="form-input disabled-input"
                            title="Password is pre-filled for demonstration"
                        />
                        <span className="input-hint">* Password disabled for demo mode</span>
                    </div>

                    <button type="submit" className="login-btn">
                        Sign In
                    </button>
                </form>

                <div className="login-footer">
                    <p>Mock Authentication purely for role-based dashboard demonstration.</p>
                </div>
            </div>
        </div>
    );
}
