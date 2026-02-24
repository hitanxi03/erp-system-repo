import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Filter, MoreVertical } from 'lucide-react';
import './HRModule.css';

// Mock initial data
const initialEmployees = [
    { id: 'EMP-001', name: 'Alice Smith', email: 'alice.smith@erp.com', role: 'Software Engineer', department: 'Engineering', status: 'Active', joinDate: '2023-01-15' },
    { id: 'EMP-002', name: 'Robert Johnson', email: 'robert.j@erp.com', role: 'Sales Executive', department: 'Sales', status: 'Active', joinDate: '2022-11-01' },
    { id: 'EMP-003', name: 'Emily Davis', email: 'emily.d@erp.com', role: 'HR Manager', department: 'Human Resources', status: 'Active', joinDate: '2021-08-22' },
    { id: 'EMP-004', name: 'Michael Brown', email: 'michael.b@erp.com', role: 'Marketing Specialist', department: 'Marketing', status: 'On Leave', joinDate: '2023-05-10' },
    { id: 'EMP-005', name: 'Sarah Wilson', email: 'sarah.w@erp.com', role: 'QA Tester', department: 'Engineering', status: 'Inactive', joinDate: '2020-03-12' },
    { id: 'EMP-006', name: 'David Lee', email: 'david.l@erp.com', role: 'Product Manager', department: 'Product', status: 'Active', joinDate: '2022-02-18' },
];

export default function ManageEmployees() {
    const [employees, setEmployees] = useState(initialEmployees);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Active': return 'badge-active';
            case 'Inactive': return 'badge-inactive';
            default: return 'badge-pending'; // On Leave etc
        }
    };

    const getInitials = (name) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            setEmployees(employees.filter(e => e.id !== id));
        }
    };

    return (
        <div className="hr-container">
            <div className="hr-header">
                <div>
                    <h1 className="hr-title">Manage Employees</h1>
                    <p className="hr-subtitle">View, edit, and manage employee directories and records.</p>
                </div>
                <div className="hr-actions">
                    <button className="primary-btn flex items-center gap-2">
                        <Plus size={18} />
                        Add New Employee
                    </button>
                    <button className="text-btn flex items-center gap-2" style={{ border: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
                        <Filter size={18} />
                        Filter
                    </button>
                </div>
            </div>

            <div className="hr-table-container">
                <div className="hr-table-toolbar">
                    <div className="hr-search">
                        <Search size={18} className="hr-search-icon" />
                        <input
                            type="text"
                            placeholder="Search employees by name, role, or department..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
                <div className="table-responsive">
                    <table className="hr-table">
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Employee ID</th>
                                <th>Department</th>
                                <th>Role</th>
                                <th>Join Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEmployees.length > 0 ? (
                                filteredEmployees.map((emp) => (
                                    <tr key={emp.id}>
                                        <td>
                                            <div className="user-info-cell">
                                                <div className="user-avatar">{getInitials(emp.name)}</div>
                                                <div className="user-details">
                                                    <span className="user-name">{emp.name}</span>
                                                    <span className="user-email">{emp.email}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="font-medium text-muted">{emp.id}</td>
                                        <td>{emp.department}</td>
                                        <td>{emp.role}</td>
                                        <td>{emp.joinDate}</td>
                                        <td>
                                            <span className={`badge ${getStatusBadge(emp.status)}`}>
                                                {emp.status}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button className="action-btn" title="Edit Employee">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button className="action-btn delete" onClick={() => handleDelete(emp.id)} title="Delete Employee">
                                                    <Trash2 size={16} />
                                                </button>
                                                <button className="action-btn" title="More Options">
                                                    <MoreVertical size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                        No employees found matching your search.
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
