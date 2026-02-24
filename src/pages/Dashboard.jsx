import {
    DollarSign,
    Users,
    ShoppingBag,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    UserPlus,
    PackageCheck
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import { useAuth } from "../context/AuthContext";
import "./Dashboard.css";

const revenueData = [
    { name: 'Jan', revenue: 4000, expenses: 2400 },
    { name: 'Feb', revenue: 3000, expenses: 1398 },
    { name: 'Mar', revenue: 5000, expenses: 3800 },
    { name: 'Apr', revenue: 2780, expenses: 3908 },
    { name: 'May', revenue: 6890, expenses: 4800 },
    { name: 'Jun', revenue: 8390, expenses: 3800 },
    { name: 'Jul', revenue: 9490, expenses: 4300 },
];

const salesData = [
    { name: 'Electronics', sales: 4000 },
    { name: 'Clothing', sales: 3000 },
    { name: 'Home', sales: 2000 },
    { name: 'Books', sales: 2780 },
    { name: 'Sports', sales: 1890 },
];

// HR Data
const hiringData = [
    { month: 'Jan', hires: 4, departures: 1 },
    { month: 'Feb', hires: 6, departures: 0 },
    { month: 'Mar', hires: 3, departures: 2 },
    { month: 'Apr', hires: 8, departures: 1 },
    { month: 'May', hires: 5, departures: 1 },
    { month: 'Jun', hires: 12, departures: 3 },
];

const departmentData = [
    { name: 'Engineering', value: 45 },
    { name: 'Sales', value: 28 },
    { name: 'Support', value: 35 },
    { name: 'Finance', value: 12 },
    { name: 'HR', value: 8 },
    { name: 'Legal', value: 4 },
];

const PIE_COLORS = ['#4f46e5', '#38bdf8', '#fbbf24', '#10b981', '#f43f5e', '#8b5cf6'];

const recentActivities = [
    { id: 1, type: 'Order', description: 'New order #1234 from John Doe', amount: '+$120.00', time: '2 mins ago', status: 'completed' },
    { id: 2, type: 'Payment', description: 'Payment received for App redesign', amount: '+$3,400.00', time: '1 hour ago', status: 'completed' },
    { id: 3, type: 'Refund', description: 'Refund processed for order #1210', amount: '-$45.00', time: '3 hours ago', status: 'pending' },
    { id: 4, type: 'Order', description: 'New order #1235 from Jane Smith', amount: '+$290.00', time: '5 hours ago', status: 'completed' },
    { id: 5, type: 'System', description: 'Database backup completed successfully', amount: '', time: '1 day ago', status: 'completed' },
];

const hrActivities = [
    { id: 1, type: 'Leave', description: 'Annual leave approved for John Smith', amount: '5 Days', time: '2 mins ago', status: 'completed' },
    { id: 2, type: 'Hire', description: 'New employee onboarded: Sarah Davis', amount: 'Engineering', time: '1 hour ago', status: 'completed' },
    { id: 3, type: 'Payroll', description: 'October 2023 Payroll Processing', amount: '', time: '3 hours ago', status: 'pending' },
];

export default function Dashboard() {
    const { user } = useAuth();

    // Define KPIs dynamically based on all possible roles
    const ALL_KPIS = [
        {
            title: "Total Revenue",
            value: "$124,563.00",
            change: "+14.5%",
            trend: "up",
            icon: <DollarSign size={24} />,
            color: "primary",
            roles: ['admin', 'sales']
        },
        {
            title: "Active Users",
            value: "2,430",
            change: "+5.2%",
            trend: "up",
            icon: <Users size={24} />,
            color: "secondary",
            roles: ['admin', 'hr']
        },
        {
            title: "New Orders",
            value: "356",
            change: "-2.4%",
            trend: "down",
            icon: <ShoppingBag size={24} />,
            color: "warning",
            roles: ['admin', 'sales', 'inventory']
        },
        {
            title: "Conversion Rate",
            value: "3.24%",
            change: "+1.2%",
            trend: "up",
            icon: <TrendingUp size={24} />,
            color: "info",
            roles: ['admin', 'sales']
        },
        {
            title: "New Hires",
            value: "12",
            change: "+2",
            trend: "up",
            icon: <UserPlus size={24} />,
            color: "secondary",
            roles: ['hr']
        },
        {
            title: "Open Positions",
            value: "8",
            change: "+1",
            trend: "up",
            icon: <Users size={24} />,
            color: "primary",
            roles: ['hr']
        },
        {
            title: "Stock Alerts",
            value: "24",
            change: "-5",
            trend: "down",
            icon: <PackageCheck size={24} />,
            color: "warning",
            roles: ['inventory']
        }
    ];

    const visibleKpis = ALL_KPIS.filter(kpi => kpi.roles.includes(user?.role));

    const showRevenueChart = ['admin', 'sales'].includes(user?.role);
    const showSalesChart = ['admin', 'sales', 'inventory'].includes(user?.role);
    const showHrCharts = ['hr'].includes(user?.role); // Show mostly HR specific charts to HR role
    const isHrUser = user?.role === 'hr';

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">Dashboard Overview</h1>
                    <p className="dashboard-subtitle">Welcome back, {user?.name || 'User'}. Here's what's happening today.</p>
                </div>
                <button className="primary-btn">Download Report</button>
            </div>

            {/* KPI Cards */}
            <div className="kpi-grid">
                {visibleKpis.map((kpi, index) => (
                    <div key={index} className="kpi-card card">
                        <div className={`kpi-icon-wrapper ${kpi.color}`}>
                            {kpi.icon}
                        </div>
                        <div className="kpi-content">
                            <h3 className="kpi-title">{kpi.title}</h3>
                            <div className="kpi-value-row">
                                <span className="kpi-value">{kpi.value}</span>
                                <span className={`kpi-change ${kpi.trend === 'up' ? 'positive' : 'negative'}`}>
                                    {kpi.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                    {kpi.change}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Array */}

            {/* Standard Metrics Container */}
            {(showRevenueChart || showSalesChart) && !showHrCharts && (
                <div className="charts-grid" style={{ gridTemplateColumns: showRevenueChart && showSalesChart ? 'repeat(3, 1fr)' : '1fr' }}>

                    {/* Main Chart */}
                    {showRevenueChart && (
                        <div className={`chart-card card ${showSalesChart ? 'col-span-2' : ''}`}>
                            <div className="chart-header">
                                <h3 className="chart-title">Revenue Overview</h3>
                                <select className="chart-select">
                                    <option>Last 7 months</option>
                                    <option>This Year</option>
                                </select>
                            </div>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} dx={-10} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: '8px' }}
                                            itemStyle={{ color: 'var(--text-main)' }}
                                        />
                                        <Area type="monotone" dataKey="revenue" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}

                    {/* Secondary Chart */}
                    {showSalesChart && (
                        <div className="chart-card card">
                            <div className="chart-header">
                                <h3 className="chart-title">Sales by Category</h3>
                            </div>
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} dy={10} fontSize={12} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} fontSize={12} />
                                        <Tooltip
                                            cursor={{ fill: 'var(--bg-hover)' }}
                                            contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: '8px' }}
                                        />
                                        <Bar dataKey="sales" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* HR Metrics Container */}
            {showHrCharts && (
                <div className="charts-grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
                    {/* Hiring Trends Bar Chart */}
                    <div className="chart-card card">
                        <div className="chart-header">
                            <h3 className="chart-title">Hiring vs Departures (YTD)</h3>
                        </div>
                        <div className="chart-container">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={hiringData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} dy={10} fontSize={12} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} fontSize={12} />
                                    <Tooltip
                                        cursor={{ fill: 'var(--bg-hover)' }}
                                        contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: '8px' }}
                                    />
                                    <Bar dataKey="hires" name="New Hires" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="departures" name="Departures" fill="var(--danger)" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Department Distribution Pie Chart */}
                    <div className="chart-card card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                        <h3 className="chart-title" style={{ marginBottom: '1rem' }}>Employees by Department</h3>
                        <div style={{ flex: 1, minHeight: 220 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={departmentData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {departmentData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: '8px' }}
                                        itemStyle={{ color: 'var(--text-main)' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        {/* Custom Legend */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginTop: '1rem' }}>
                            {departmentData.map((entry, index) => (
                                <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}></div>
                                    {entry.name}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}


            {/* Recent Activity */}
            <div className="activity-section card">
                <div className="activity-header">
                    <h3 className="section-title">{isHrUser ? 'Recent HR Actions' : 'Recent Activity'}</h3>
                    <button className="text-btn">View All</button>
                </div>
                <div className="table-responsive">
                    <table className="activity-table">
                        <thead>
                            <tr>
                                <th>Description</th>
                                <th>{isHrUser ? 'Details' : 'Amount'}</th>
                                <th>Status</th>
                                <th>Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(isHrUser ? hrActivities : recentActivities).map((activity) => (
                                <tr key={activity.id}>
                                    <td>
                                        <div className="activity-desc">
                                            <span className="activity-type-badge">{activity.type}</span>
                                            <span className="activity-text">{activity.description}</span>
                                        </div>
                                    </td>
                                    <td className="activity-amount font-medium">{activity.amount}</td>
                                    <td>
                                        <span className={`status-badge ${activity.status}`}>
                                            {activity.status}
                                        </span>
                                    </td>
                                    <td className="activity-time">{activity.time}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
