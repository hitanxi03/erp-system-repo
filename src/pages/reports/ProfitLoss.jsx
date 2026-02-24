import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Download, CreditCard } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './ReportsModule.css';

const plData = [
    { month: 'Jan', revenue: 65000, expenses: 42000, profit: 23000 },
    { month: 'Feb', revenue: 72000, expenses: 45000, profit: 27000 },
    { month: 'Mar', revenue: 86000, expenses: 51000, profit: 35000 },
    { month: 'Apr', revenue: 81000, expenses: 48000, profit: 33000 },
    { month: 'May', revenue: 95000, expenses: 53000, profit: 42000 },
    { month: 'Jun', revenue: 110000, expenses: 60000, profit: 50000 },
];

export default function ProfitLoss() {
    return (
        <div className="reports-container">
            <div className="reports-header" style={{ marginBottom: '1.5rem' }}>
                <div>
                    <h1 className="reports-title">Profit & Loss Statement Focus</h1>
                    <p className="reports-subtitle">Comprehensive breakdown of company revenues, overheads, and net margins.</p>
                </div>
                <button className="primary-btn flex items-center gap-2">
                    <Download size={18} /> Download Statement
                </button>
            </div>

            {/* Income Sheet Summary */}
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ flex: 1, padding: '1.5rem', borderLeft: '4px solid #10b981', background: 'var(--bg-surface)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <TrendingUp size={20} color="#10b981" />
                        <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Gross Revenue</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                        $509,000 <span style={{ fontSize: '1rem', color: '#166534', fontWeight: 500 }}>+18.2%</span>
                    </div>
                </div>

                <div className="card" style={{ flex: 1, padding: '1.5rem', borderLeft: '4px solid #f43f5e', background: 'var(--bg-surface)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <CreditCard size={20} color="#f43f5e" />
                        <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Total Expenses</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                        $299,000 <span style={{ fontSize: '1rem', color: '#991b1b', fontWeight: 500 }}>+5.1%</span>
                    </div>
                </div>

                <div className="card" style={{ flex: 1, padding: '1.5rem', borderLeft: '4px solid #4f46e5', background: 'var(--bg-surface)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <DollarSign size={20} color="#4f46e5" />
                        <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Net Profit</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                        $210,000 <span style={{ fontSize: '1rem', color: '#166534', fontWeight: 500 }}>+42.5%</span>
                    </div>
                </div>
            </div>

            {/* P&L Chart */}
            <div className="report-chart-card">
                <div className="report-chart-header">
                    <h3 className="report-chart-title">Revenue vs Expenses Margin</h3>
                </div>
                <div style={{ height: 400 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={plData} margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.5} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.5} />
                                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} dx={-10} tickFormatter={(val) => `$${val / 1000}k`} />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                            <Tooltip formatter={(value) => `$${value.toLocaleString()}`} contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: '8px' }} />
                            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorExp)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

        </div>
    );
}
