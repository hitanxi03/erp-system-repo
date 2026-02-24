import React, { useState } from 'react';
import { Calendar, Filter, Check, X } from 'lucide-react';
import './EmployeeModule.css';

const mockLeaveRequests = [
    { id: 'LR-101', name: 'Laura Martinez', type: 'Annual Leave', startDate: '2023-11-01', endDate: '2023-11-05', days: 5, status: 'Pending' },
    { id: 'LR-102', name: 'Kevin White', type: 'Sick Leave', startDate: '2023-10-25', endDate: '2023-10-26', days: 2, status: 'Approved' },
    { id: 'LR-103', name: 'Jessica Taylor', type: 'Maternity Leave', startDate: '2023-12-01', endDate: '2024-03-31', days: 120, status: 'Approved' },
    { id: 'LR-104', name: 'Thomas Anderson', type: 'Personal Leave', startDate: '2023-10-20', endDate: '2023-10-20', days: 1, status: 'Rejected' },
    { id: 'LR-105', name: 'Rachel Green', type: 'Annual Leave', startDate: '2023-11-15', endDate: '2023-11-25', days: 10, status: 'Pending' },
];

export default function LeaveManagement() {
    const [requests, setRequests] = useState(mockLeaveRequests);
    const [filter, setFilter] = useState('All');

    const filteredRequests = requests.filter(req => filter === 'All' ? true : req.status === filter);

    const handleAction = (id, newStatus) => {
        setRequests(requests.map(req => req.id === id ? { ...req, status: newStatus } : req));
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Approved': return 'status-approved';
            case 'Rejected': return 'status-rejected';
            default: return 'status-pending';
        }
    };

    return (
        <div className="employee-container">
            <div className="employee-header">
                <div>
                    <h1 className="employee-title">Leave Management</h1>
                    <p className="employee-subtitle">Review, approve, and manage employee time-off requests.</p>
                </div>
                <button className="primary-btn flex items-center gap-2">
                    <Calendar size={18} /> Apply for Leave
                </button>
            </div>

            <div className="emp-table-container">
                <div className="hr-table-toolbar" style={{ borderBottom: '1px solid var(--border)', justifyContent: 'flex-start', gap: '1rem' }}>
                    <div className="form-group flex items-center gap-2 m-0" style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Filter size={18} className="text-muted" />
                        <span className="text-sm font-medium text-muted">Filter by Status:</span>
                        <select
                            className="form-select"
                            style={{ padding: '0.4rem 1rem', width: '200px' }}
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="All">All Requests</option>
                            <option value="Pending">Pending</option>
                            <option value="Approved">Approved</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="emp-table">
                        <thead>
                            <tr>
                                <th>Request ID</th>
                                <th>Employee</th>
                                <th>Leave Type</th>
                                <th>Duration</th>
                                <th>Total Days</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRequests.map((req) => (
                                <tr key={req.id}>
                                    <td className="font-medium">{req.id}</td>
                                    <td><span style={{ fontWeight: 600 }}>{req.name}</span></td>
                                    <td>{req.type}</td>
                                    <td>{req.startDate} to {req.endDate}</td>
                                    <td>{req.days} days</td>
                                    <td>
                                        <span className={`status-badge ${getStatusBadge(req.status)}`}>
                                            {req.status}
                                        </span>
                                    </td>
                                    <td>
                                        {req.status === 'Pending' ? (
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button onClick={() => handleAction(req.id, 'Approved')} className="action-btn" style={{ color: '#166534', backgroundColor: '#dcfce7' }} title="Approve">
                                                    <Check size={16} />
                                                </button>
                                                <button onClick={() => handleAction(req.id, 'Rejected')} className="action-btn" style={{ color: '#991b1b', backgroundColor: '#fee2e2' }} title="Reject">
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        ) : (
                                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Actioned</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {filteredRequests.length === 0 && (
                                <tr>
                                    <td colSpan="7" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                        No leave requests found for this filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
