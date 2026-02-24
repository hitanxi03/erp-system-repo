import { Bell, Search, User, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
    const { user } = useAuth();

    return (
        <header className="navbar">
            <div className="navbar-left">
                <button className="mobile-menu-btn">
                    <Menu size={24} />
                </button>
                <div className="search-container">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search transactions, customers, etc..."
                        className="search-input"
                    />
                </div>
            </div>

            <div className="navbar-right">
                <button className="icon-btn notification-btn">
                    <Bell size={20} />
                    <span className="notification-badge"></span>
                </button>

                <div className="user-profile">
                    <div className="avatar">
                        <User size={20} />
                    </div>
                    <div className="user-info">
                        <span className="user-name">{user?.name || 'Loading...'}</span>
                        <span className="user-role" style={{ textTransform: 'capitalize' }}>
                            {user?.role?.replace('_', ' ') || 'User'}
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
}
