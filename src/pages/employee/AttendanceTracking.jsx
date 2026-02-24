import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './EmployeeModule.css';

const weekData = [
    { day: 'Mon', present: 135, absent: 4, late: 3 },
    { day: 'Tue', present: 138, absent: 2, late: 2 },
    { day: 'Wed', present: 134, absent: 5, late: 3 },
    { day: 'Thu', present: 136, absent: 3, late: 3 },
    { day: 'Fri', present: 132, absent: 6, late: 4 },
];

const todaysLogs = [
    { empId: 'EMP-012', name: 'Laura Martinez', timeIn: '08:55 AM', timeOut: '-', status: 'Present' },
    { empId: 'EMP-045', name: 'Kevin White', timeIn: '09:15 AM', timeOut: '-', status: 'Late' },
    { empId: 'EMP-067', name: 'Jessica Taylor', timeIn: '-', timeOut: '-', status: 'Absent' },
    { empId: 'EMP-089', name: 'Thomas Anderson', timeIn: '08:45 AM', timeOut: '-', status: 'Present' },
    { empId: 'EMP-102', name: 'Rachel Green', timeIn: '09:30 AM', timeOut: '-', status: 'Late' },
];

export default function AttendanceTracking() {
    return (
        <div className="employee-container">
            <div className="employee-header">
                <div>
                    <h1 className="employee-title">Attendance Tracking</h1>
                    <p className="employee-subtitle">Monitor daily check-ins, check-outs, and attendance trends.</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-surface)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <CalendarIcon size={18} color="var(--primary)" />
                    <span style={{ fontWeight: 600 }}>Today: {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid var(--primary)' }}>
                    <UsersIcon />
                    <div><p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Workforce</p><h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>142</h3></div>
                </div>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid #10b981' }}>
                    <div style={{ color: '#10b981' }}><CheckCircle size={32} /></div>
                    <div><p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Present Today</p><h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>132</h3></div>
                </div>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid #f59e0b' }}>
                    <div style={{ color: '#f59e0b' }}><Clock size={32} /></div>
                    <div><p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Late Arrivals</p><h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>4</h3></div>
                </div>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '4px solid #ef4444' }}>
                    <div style={{ color: '#ef4444' }}><XCircle size={32} /></div>
                    <div><p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Absent</p><h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>6</h3></div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {/* Weekly Trend Chart */}
                <div className="card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1.5rem' }}>Attendance Trends (This Week)</h3>
                    <div style={{ height: 300 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weekData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip cursor={{ fill: 'var(--bg-hover)' }} contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)', borderRadius: '8px' }} />
                                <Bar dataKey="present" name="Present" stackId="a" fill="#10b981" radius={[0, 0, 4, 4]} />
                                <Bar dataKey="late" name="Late" stackId="a" fill="#f59e0b" />
                                <Bar dataKey="absent" name="Absent" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Today's Log Table */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Today's Latest Logs</h3>
                        <button className="text-btn" style={{ fontSize: '0.875rem' }}>View All Logs</button>
                    </div>
                    <div className="table-responsive" style={{ flex: 1 }}>
                        <table className="emp-table">
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>Time In</th>
                                    <th>Time Out</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {todaysLogs.map((log, idx) => (
                                    <tr key={idx}>
                                        <td>
                                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                <span style={{ fontWeight: 600 }}>{log.name}</span>
                                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{log.empId}</span>
                                            </div>
                                        </td>
                                        <td style={{ fontWeight: 500 }}>{log.timeIn}</td>
                                        <td style={{ color: 'var(--text-muted)' }}>{log.timeOut}</td>
                                        <td>
                                            <span className={`status-badge status-${log.status.toLowerCase()}`}>
                                                {log.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Simple internal icon for layout
function UsersIcon() {
    return <div style={{ color: 'var(--primary)' }}><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></div>
}
