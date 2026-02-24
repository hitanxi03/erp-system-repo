import React, { useState } from 'react';
import { Download, Filter, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './ReportsModule.css';

const salesData = [
    { date: '2023-10-01', electronics: 4000, furniture: 2400, software: 2400 },
    { date: '2023-10-05', electronics: 3000, furniture: 1398, software: 2210 },
    { date: '2023-10-10', electronics: 2000, furniture: 9800, software: 2290 },
    { date: '2023-10-15', electronics: 2780, furniture: 3908, software: 2000 },
    { date: '2023-10-20', electronics: 1890, furniture: 4800, software: 2181 },
    { date: '2023-10-25', electronics: 2390, furniture: 3800, software: 2500 },
    { date: '2023-10-31', electronics: 3490, furniture: 4300, software: 2100 },
];

const tabularData = [
    { id: 'INV-001', date: '2023-10-28', customer: 'Acme Corp', amount: 4500, category: 'Software', status: 'Completed' },
    { id: 'INV-002', date: '2023-10-29', customer: 'Global Tech', amount: 1250, category: 'Electronics', status: 'Completed' },
    { id: 'INV-003', date: '2023-10-30', customer: 'Stark Industries', amount: 8900, category: 'Furniture', status: 'Pending' },
    { id: 'INV-004', date: '2023-10-31', customer: 'Wayne Enterprises', amount: 3200, category: 'Electronics', status: 'Completed' },
];

export default function SalesReports() {
    const [dateRange, setDateRange] = useState('Last 30 Days');

    return (
        <div className="reports-container">
            <div className="reports-header">
                <div>
                    <h1 className="reports-title">Sales Analytics Report</h1>
                    <p className="reports-subtitle">Detailed breakdown of sales performance across categories.</p>
                </div>
                <button className="report-download-btn">
                    <Download size={18} /> Export CSV
                </button>
            </div>

            <div className="report-controls">
                <div className="control-group">
                    <label className="control-label">Date Range</label>
                    <select className="control-select" value={dateRange} onChange={e => setDateRange(e.target.value)}>
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>This Quarter</option>
                        <option>This Year</option>
                    </select>
                </div>
                <div className="control-group">
                    <label className="control-label">Product Category</label>
                    <select className="control-select">
                        <option>All Categories</option>
                        <option>Electronics</option>
                        <option>Furniture</option>
                        <option>Software</option>
                    </select>
                </div>
                <div className="control-group">
                    <label className="control-label">Sales Representative</label>
                    <select className="control-select">
                        <option>All Representatives</option>
                        <option>John Doe</option>
                        <option>Jane Smith</option>
                    </select>
                </div>
                <button className="primary-btn" style={{ padding: '0.625rem 1.5rem' }}>
                    Generate
                </button>
            </div>

            <div className="report-chart-card">
                <div className="report-chart-header">
                    <h3 className="report-chart-title">Revenue by Category Trends</h3>
                </div>
                <div style={{ height: 350 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={salesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorElec" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorFurn" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} dx={-10} />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: '8px' }} />
                            <Area type="monotone" dataKey="electronics" stroke="#4f46e5" fillOpacity={1} fill="url(#colorElec)" />
                            <Area type="monotone" dataKey="furniture" stroke="#10b981" fillOpacity={1} fill="url(#colorFurn)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="report-table-wrapper">
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Detailed Transactions</h3>
                </div>
                <div className="table-responsive">
                    <table className="report-table">
                        <thead>
                            <tr>
                                <th>Invoice ID</th>
                                <th>Date</th>
                                <th>Client / Customer</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tabularData.map((row) => (
                                <tr key={row.id}>
                                    <td className="font-medium text-muted">{row.id}</td>
                                    <td>{row.date}</td>
                                    <td className="font-medium">{row.customer}</td>
                                    <td>{row.category}</td>
                                    <td>
                                        <span style={{ padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, background: row.status === 'Completed' ? '#dcfce7' : '#fef9c3', color: row.status === 'Completed' ? '#166534' : '#854d0e' }}>
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className="font-medium text-primary">${row.amount.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
