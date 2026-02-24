import React, { useState } from 'react';
import { Search, Download, DollarSign } from 'lucide-react';
import './EmployeeModule.css';

const mockSalaryRecords = [
    { id: 'PAY-1001', employee: 'Alice Smith', empId: 'EMP-001', month: 'October 2023', base: 8500, bonus: 500, deductions: 1200, net: 7800, status: 'Paid' },
    { id: 'PAY-1002', employee: 'Robert Johnson', empId: 'EMP-002', month: 'October 2023', base: 6000, bonus: 1200, deductions: 800, net: 6400, status: 'Paid' },
    { id: 'PAY-1003', employee: 'Emily Davis', empId: 'EMP-003', month: 'October 2023', base: 7200, bonus: 0, deductions: 1000, net: 6200, status: 'Processing' },
    { id: 'PAY-1004', employee: 'Michael Brown', empId: 'EMP-004', month: 'October 2023', base: 5500, bonus: 200, deductions: 750, net: 4950, status: 'Processing' },
    { id: 'PAY-1005', employee: 'Alice Smith', empId: 'EMP-001', month: 'September 2023', base: 8500, bonus: 500, deductions: 1200, net: 7800, status: 'Paid' },
];

export default function SalaryRecords() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredRecords = mockSalaryRecords.filter(rec =>
        rec.employee.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rec.empId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rec.month.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="employee-container">
            <div className="employee-header">
                <div>
                    <h1 className="employee-title">Salary & Payroll Records</h1>
                    <p className="employee-subtitle">Manage employee compensations, bonuses, and generated payslips.</p>
                </div>
                <button className="primary-btn flex items-center gap-2">
                    <DollarSign size={18} /> Generate Payroll
                </button>
            </div>

            <div className="emp-table-container">
                <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            className="form-input"
                            style={{ paddingLeft: '2.5rem', width: '100%' }}
                            placeholder="Search by name, ID or Month..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="emp-table">
                        <thead>
                            <tr>
                                <th>Payslip ID</th>
                                <th>Employee / ID</th>
                                <th>Month</th>
                                <th>Base Salary</th>
                                <th>Bonus</th>
                                <th>Deductions</th>
                                <th>Net Pay</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRecords.map((record) => (
                                <tr key={record.id}>
                                    <td className="font-medium">{record.id}</td>
                                    <td>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ fontWeight: 600 }}>{record.employee}</span>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{record.empId}</span>
                                        </div>
                                    </td>
                                    <td>{record.month}</td>
                                    <td>${record.base.toLocaleString()}</td>
                                    <td>${record.bonus.toLocaleString()}</td>
                                    <td style={{ color: 'var(--danger)' }}>-${record.deductions.toLocaleString()}</td>
                                    <td style={{ fontWeight: 700, color: 'var(--primary)' }}>${record.net.toLocaleString()}</td>
                                    <td>
                                        <span className={`status-badge ${record.status === 'Paid' ? 'status-approved' : 'status-pending'}`}>
                                            {record.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="text-btn" style={{ padding: '0.25rem', color: 'var(--primary)' }} title="Download Payslip">
                                            <Download size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
