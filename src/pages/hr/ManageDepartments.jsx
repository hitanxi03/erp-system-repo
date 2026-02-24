import React, { useState } from 'react';
import { Briefcase, Plus, Users, Search, MoreVertical, Edit2 } from 'lucide-react';
import './HRModule.css';

const initialDepartments = [
    { id: 'DEP-01', name: 'Engineering', manager: 'John Doe', headCount: 45, budget: '$1.2M', status: 'Active' },
    { id: 'DEP-02', name: 'Sales & Marketing', manager: 'Jane Smith', headCount: 28, budget: '$800K', status: 'Active' },
    { id: 'DEP-03', name: 'Human Resources', manager: 'Emily Davis', headCount: 8, budget: '$250K', status: 'Active' },
    { id: 'DEP-04', name: 'Finance', manager: 'Michael Brown', headCount: 12, budget: '$400K', status: 'Active' },
    { id: 'DEP-05', name: 'Customer Support', manager: 'Sarah Wilson', headCount: 35, budget: '$600K', status: 'Active' },
    { id: 'DEP-06', name: 'Legal', manager: 'Robert Johnson', headCount: 4, budget: '$300K', status: 'Pending Review' },
];

export default function ManageDepartments() {
    const [departments, setDepartments] = useState(initialDepartments);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredDepartments = departments.filter(dept =>
        dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.manager.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="hr-container">
            <div className="hr-header">
                <div>
                    <h1 className="hr-title">Manage Departments</h1>
                    <p className="hr-subtitle">Overview of organizational structure, department heads, and allocations.</p>
                </div>
                <div className="hr-actions">
                    <button className="primary-btn flex items-center gap-2">
                        <Plus size={18} />
                        Create Department
                    </button>
                </div>
            </div>

            <div className="hr-table-toolbar" style={{ borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0', border: '1px solid var(--border)', borderBottom: 'none' }}>
                <div className="hr-search">
                    <Search size={18} className="hr-search-icon" />
                    <input
                        type="text"
                        placeholder="Search departments or managers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="dept-grid" style={{ marginTop: '1.5rem' }}>
                {filteredDepartments.map((dept) => (
                    <div key={dept.id} className="dept-card">
                        <div className="dept-card-header">
                            <div className="dept-icon-wrapper">
                                <Briefcase size={24} />
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="action-btn"><Edit2 size={16} /></button>
                                <button className="action-btn"><MoreVertical size={16} /></button>
                            </div>
                        </div>
                        <h3 className="dept-title">{dept.name}</h3>
                        <p className="text-muted font-medium mt-1 text-sm">{dept.id}</p>

                        <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div className="user-avatar" style={{ width: 28, height: 28, fontSize: '0.7rem' }}>
                                {dept.manager.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                                <p className="text-xs text-muted">Department Head</p>
                                <p className="font-medium text-sm">{dept.manager}</p>
                            </div>
                        </div>

                        <div className="dept-stats">
                            <div className="dept-stat-item">
                                <span className="dept-stat-label flex items-center gap-1"><Users size={14} /> Headcount</span>
                                <span className="dept-stat-value">{dept.headCount} Employees</span>
                            </div>
                            <div className="dept-stat-item" style={{ textAlign: 'right' }}>
                                <span className="dept-stat-label">Annual Budget</span>
                                <span className="dept-stat-value">{dept.budget}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {filteredDepartments.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                    No departments found matching your search.
                </div>
            )}
        </div>
    );
}
