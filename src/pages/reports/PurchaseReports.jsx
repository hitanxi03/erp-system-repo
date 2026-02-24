import React, { useState } from 'react';
import { ShoppingCart, Download, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './ReportsModule.css';

const purchaseData = [
    { month: 'Jul', hardware: 4000, software: 2400, office: 1000 },
    { month: 'Aug', hardware: 3000, software: 1398, office: 1500 },
    { month: 'Sep', hardware: 5000, software: 3800, office: 1200 },
    { month: 'Oct', hardware: 2780, software: 3908, office: 800 },
    { month: 'Nov', hardware: 6890, software: 4800, office: 2000 },
    { month: 'Dec', hardware: 8390, software: 3800, office: 1800 },
];

const vendorSpending = [
    { vendor: 'Techtronics Inc', amount: '$45,200', category: 'Hardware', trend: 'up' },
    { vendor: 'Cloud Services Ltd', amount: '$32,150', category: 'Software', trend: 'up' },
    { vendor: 'OfficePlus Supplies', amount: '$12,400', category: 'Office', trend: 'down' },
    { vendor: 'MegaFurnishings', amount: '$8,900', category: 'Furniture', trend: 'down' },
];

export default function PurchaseReports() {
    return (
        <div className="reports-container">
            <div className="reports-header" style={{ marginBottom: '1rem' }}>
                <div>
                    <h1 className="reports-title">Procurement & Purchase Reports</h1>
                    <p className="reports-subtitle">Track outbound spending, vendor invoices, and procurement trends.</p>
                </div>
                <button className="primary-btn flex items-center gap-2">
                    <Download size={18} /> Export Data
                </button>
            </div>

            {/* Spending Overview */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ padding: '1.5rem', background: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600 }}>Total Spend (YTD)</h3>
                        <ShoppingCart size={20} color="var(--primary)" />
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)' }}>$1,245,600</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#166534', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                        <ArrowDownRight size={16} /> -4.5% from last year
                    </div>
                </div>
                <div className="card" style={{ padding: '1.5rem', background: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem' }}>Avg. Order Value</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)' }}>$4,320</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#991b1b', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                        <ArrowUpRight size={16} /> +12% from last year
                    </div>
                </div>
                <div className="card" style={{ padding: '1.5rem', background: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem' }}>Active Vendors</h3>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)' }}>48</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#166534', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                        <ArrowUpRight size={16} /> +3 new this month
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                {/* Spend Chart */}
                <div className="report-chart-card" style={{ marginBottom: 0 }}>
                    <h3 className="report-chart-title">Spending by Category (H2)</h3>
                    <div style={{ height: 300 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={purchaseData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip cursor={{ fill: 'var(--bg-hover)' }} contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: '8px' }} />
                                <Bar dataKey="hardware" name="Hardware" stackId="a" fill="#10b981" />
                                <Bar dataKey="software" name="Software" stackId="a" fill="#4f46e5" />
                                <Bar dataKey="office" name="Office Supplies" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Vendors */}
                <div className="report-chart-card" style={{ marginBottom: 0 }}>
                    <h3 className="report-chart-title">Top Vendors</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {vendorSpending.map((vendor, idx) => (
                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                                <div>
                                    <h4 style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-main)' }}>{vendor.vendor}</h4>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{vendor.category}</span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                    <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{vendor.amount}</span>
                                    <span style={{ color: vendor.trend === 'up' ? '#166534' : '#991b1b', display: 'flex', alignItems: 'center' }}>
                                        {vendor.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
