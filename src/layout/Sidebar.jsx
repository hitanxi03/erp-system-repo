import { useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    ShoppingCart,
    Package,
    Settings,
    LogOut,
    CreditCard,
    Briefcase,
    BarChart,
    UserCheck,
    ChevronDown
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

export default function Sidebar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Track which main menu is expanded
    const [expandedMenu, setExpandedMenu] = useState(() => {
        if (location.pathname.startsWith('/sales')) return 'Sales Management';
        if (location.pathname.startsWith('/purchase')) return 'Purchase Management';
        if (location.pathname.startsWith('/hr') || location.pathname.startsWith('/employees')) return 'HR Module';
        if (location.pathname.startsWith('/reports')) return 'Report Section';
        return null;
    });

    // Track which nested sub-menu is expanded
    const [expandedSubMenu, setExpandedSubMenu] = useState(() => {
        if (location.pathname.startsWith('/employees')) return 'Employee Management';
        if (location.pathname.startsWith('/sales/')) return 'Sales Activities';
        if (location.pathname.startsWith('/purchase/')) return 'Procurement';
        if (location.pathname.startsWith('/reports/')) return 'Financial Reports';
        return null;
    });

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const toggleSubMenu = (menuName) => {
        if (expandedMenu === menuName) {
            setExpandedMenu(null);
            setExpandedSubMenu(null); // Close nested menus when closing main
        } else {
            setExpandedMenu(menuName);
        }
    };

    const toggleNestedMenu = (nestedName, e) => {
        e.preventDefault();
        setExpandedSubMenu(expandedSubMenu === nestedName ? null : nestedName);
    };

    const ALL_MENU_ITEMS = [
        { path: "/", name: "Dashboard", icon: <LayoutDashboard size={20} />, roles: ['admin', 'sales', 'hr', 'inventory'] },
        {
            path: "/sales",
            name: "Sales Management",
            icon: <ShoppingCart size={20} />,
            roles: ['admin', 'sales'],
            subItems: [
                { path: "/sales", name: "Sales Dashboard" },
                {
                    name: "Sales Activities",
                    subItems: [
                        { path: "/sales/gst", name: "GST Calculation" },
                        { path: "/sales/discount", name: "Discount System" },
                        { path: "/sales/payment", name: "Payment Status" }
                    ]
                }
            ]
        },
        {
            path: "/purchase",
            name: "Purchase Management",
            icon: <CreditCard size={20} />,
            roles: ['admin', 'inventory'],
            subItems: [
                { path: "/purchase", name: "Purchase Dashboard" },
                {
                    name: "Procurement",
                    subItems: [
                        { path: "/purchase/vendors", name: "Vendor List" },
                        { path: "/purchase/orders", name: "Purchase Order" },
                        { path: "/purchase/payments", name: "Supplier Payments" }
                    ]
                }
            ]
        },
        { path: "/inventory", name: "Inventory Module", icon: <Package size={20} />, roles: ['admin', 'inventory'] },
        { path: "/hr/departments", name: "Manage Departments", icon: <Briefcase size={20} />, roles: ['admin', 'hr'] },
        { path: "/employees/add", name: "Add Employee", icon: <UserCheck size={20} />, roles: ['admin', 'hr'] },
        { path: "/employees/salary", name: "Salary Records", icon: <UserCheck size={20} />, roles: ['admin', 'hr'] },
        { path: "/employees/attendance", name: "Attendance Tracking", icon: <UserCheck size={20} />, roles: ['admin', 'hr'] },
        { path: "/employees/leave", name: "Leave Management", icon: <UserCheck size={20} />, roles: ['admin', 'hr'] },
        {
            path: "/reports",
            name: "Report Section",
            icon: <BarChart size={20} />,
            roles: ['admin', 'sales', 'inventory'],
            subItems: [
                { path: "/reports", name: "Reports Dashboard" },
                {
                    name: "Financial Reports",
                    subItems: [
                        { path: "/reports/sales", name: "Sales Reports" },
                        { path: "/reports/purchase", name: "Purchase Reports" },
                        { path: "/reports/profit-loss", name: "Profit/Loss" },
                    ]
                },
                { path: "/reports/download", name: "Download PDF" }
            ]
        }
    ];

    // Filter menu items based on the current user's role
    const filteredMenuItems = ALL_MENU_ITEMS.filter(item =>
        item.roles.includes(user?.role)
    );

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-container">
                    <div className="logo-icon">E</div>
                    <span className="logo-text">ERP Nexus</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-group">
                    <p className="nav-group-title">MAIN MENU</p>
                    <ul>
                        {filteredMenuItems.map((item) => {
                            const hasSubItems = item.subItems && item.subItems.length > 0;
                            const isExpanded = expandedMenu === item.name;
                            const isActiveMain = location.pathname === item.path || (hasSubItems && location.pathname.startsWith(item.path));

                            return (
                                <li key={item.path} className="nav-item">
                                    {hasSubItems ? (
                                        <button
                                            className={`nav-link ${isActiveMain ? "active" : ""}`}
                                            onClick={() => toggleSubMenu(item.name)}
                                        >
                                            <div className="nav-link-content">
                                                <span className="nav-icon">{item.icon}</span>
                                                <span className="nav-text">{item.name}</span>
                                            </div>
                                            <span className={`chevron-icon ${isExpanded ? 'expanded' : ''}`}>
                                                <ChevronDown size={16} />
                                            </span>
                                        </button>
                                    ) : (
                                        <NavLink
                                            to={item.path}
                                            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                                        >
                                            <div className="nav-link-content">
                                                <span className="nav-icon">{item.icon}</span>
                                                <span className="nav-text">{item.name}</span>
                                            </div>
                                        </NavLink>
                                    )}

                                    {/* Render Level 2 Sub Items */}
                                    {hasSubItems && isExpanded && (
                                        <div className="sub-menu">
                                            {item.subItems.map((subItem, idx) => {
                                                if (subItem.subItems) {
                                                    // Level 3 nested menu items (Accordion)
                                                    const isNestedExpanded = expandedSubMenu === subItem.name;

                                                    return (
                                                        <div key={`nested-${idx}`} className="nested-group">
                                                            <button
                                                                className={`sub-nav-link w-full flex justify-between items-center bg-transparent border-0 cursor-pointer ${isNestedExpanded ? 'font-semibold text-primary' : ''}`}
                                                                onClick={(e) => toggleNestedMenu(subItem.name, e)}
                                                                style={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}
                                                            >
                                                                {subItem.name}
                                                                <ChevronDown size={14} className={`chevron-icon ${isNestedExpanded ? 'expanded' : ''}`} />
                                                            </button>

                                                            {isNestedExpanded && (
                                                                <div className="nested-menu">
                                                                    {subItem.subItems.map((deepItem) => (
                                                                        <NavLink
                                                                            key={deepItem.path}
                                                                            to={deepItem.path}
                                                                            className={({ isActive }) => `sub-nav-link deep-nav-link ${isActive ? "active" : ""}`}
                                                                        >
                                                                            {deepItem.name}
                                                                        </NavLink>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    )
                                                }

                                                return (
                                                    <NavLink
                                                        key={subItem.path}
                                                        to={subItem.path || '#'}
                                                        className={({ isActive }) => `sub-nav-link ${isActive ? "active" : ""}`}
                                                    >
                                                        {subItem.name}
                                                    </NavLink>
                                                )
                                            })}
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </nav>

            <div className="sidebar-footer">
                <ul>
                    <li>
                        <NavLink to="/settings" className="nav-link">
                            <div className="nav-link-content">
                                <span className="nav-icon"><Settings size={20} /></span>
                                <span className="nav-text">Settings</span>
                            </div>
                        </NavLink>
                    </li>
                    <li>
                        <button onClick={handleLogout} className="nav-link logout-btn">
                            <div className="nav-link-content">
                                <span className="nav-icon"><LogOut size={20} /></span>
                                <span className="nav-text">Logout</span>
                            </div>
                        </button>
                    </li>
                </ul>
            </div>
        </aside>
    );
}
