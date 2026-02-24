import React from 'react';
import { Users, UserCheck, Briefcase, TrendingUp, Calendar, Clock, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './hr/HRModule.css';

const hrKpis = [
    { title: "Total Employees", value: "142", change: "+12%", trend: "up", icon: <Users size={24} />, color: "primary" },
    { title: "Open Positions", value: "18", change: "+4", trend: "up", icon: <Briefcase size={24} />, color: "secondary" },
    { title: "On Leave Today", value: "6", change: "-2", trend: "down", icon: <Calendar size={24} />, color: "warning" },
    { title: "Avg. Attendance", value: "96.4%", change: "+0.8%", trend: "up", icon: <Clock size={24} />, color: "info" }
];

const departmentData = [
    { name: 'Engineering', value: 45 },
    { name: 'Sales', value: 28 },
    { name: 'Support', value: 35 },
    { name: 'Finance', value: 12 },
    { name: 'HR', value: 8 },
    { name: 'Legal', value: 4 },
];

const COLORS = ['#4f46e5', '#38bdf8', '#fbbf24', '#10b981', '#f43f5e', '#8b5cf6'];

const hiringData = [
    { month: 'Jan', hires: 4, departures: 1 },
    { month: 'Feb', hires: 6, departures: 0 },
    { month: 'Mar', hires: 3, departures: 2 },
    { month: 'Apr', hires: 8, departures: 1 },
    { month: 'May', hires: 5, departures: 1 },
    { month: 'Jun', hires: 12, departures: 3 },
];

export default function HRModule() {
    return (
        <div className="hr-container">
            <div className="hr-header">
                <div>
                    <h1 className="hr-title">Human Resources Dashboard</h1>
                    <p className="hr-subtitle">Overview of employee metrics, hiring trends, and department distributions.</p>
                </div>
                <button className="primary-btn">Generate HR Report</button>
            </div>

            {/* KPI Overview */}
            <div className="kpi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                {hrKpis.map((kpi, index) => (
                    <div key={index} className="card" style={{ padding: '1.5rem', background: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                        <div className={`kpi-icon-wrapper ${kpi.color}`} style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', background: `var(--${kpi.color}-light)`, color: `var(--${kpi.color})` }}>
                            {kpi.icon}
                        </div>
                        <h3 className="kpi-title" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{kpi.title}</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '0.5rem' }}>
                            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>{kpi.value}</span>
                            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: kpi.trend === 'up' ? '#166534' : '#991b1b', background: kpi.trend === 'up' ? '#dcfce7' : '#fee2e2', padding: '0.1rem 0.5rem', borderRadius: '1rem' }}>
                                {kpi.change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>

                {/* Hiring Trends Bar Chart */}
                <div className="card" style={{ padding: '1.5rem', background: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1.5rem' }}>Hiring vs Departures (YTD)</h3>
                    <div style={{ height: 300 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={hiringData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} dy={10} fontSize={12} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} fontSize={12} />
                                <RechartsTooltip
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
                <div className="card" style={{ padding: '1.5rem', background: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Employees by Department</h3>
                    <div style={{ height: 260 }}>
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
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <RechartsTooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: '8px' }}
                                    itemStyle={{ color: 'var(--text-main)' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    {/* Custom Legend */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
                        {departmentData.map((entry, index) => (
                            <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: COLORS[index % COLORS.length] }}></div>
                                {entry.name}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
}
