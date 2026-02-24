import React from 'react';
import { Download, FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import './ReportsModule.css';

const reportsList = [
    { title: 'Annual Employee Performance Review', date: 'Dec 05, 2023', size: '2.4 MB', type: 'PDF', status: 'Ready' },
    { title: 'Q3 Financial Audit & Profit Loss (P&L)', date: 'Oct 15, 2023', size: '4.8 MB', type: 'PDF', status: 'Ready' },
    { title: 'Monthly Inventory Valuation Report', date: 'Nov 01, 2023', size: '1.2 MB', type: 'PDF', status: 'Ready' },
    { title: 'Supplier Compliance Audit 2023', date: 'Sep 20, 2023', size: '8.4 MB', type: 'PDF', status: 'Processing' },
    { title: 'Q4 Sales Forecast Analysis', date: 'Nov 12, 2023', size: 'Failed', type: 'PDF', status: 'Failed' },
];

export default function DownloadReports() {
    return (
        <div className="reports-container">
            <div className="reports-header" style={{ marginBottom: '1rem' }}>
                <div>
                    <h1 className="reports-title">Report Center & Downloads</h1>
                    <p className="reports-subtitle">Access and download generated PDF reports spanning all departments.</p>
                </div>
            </div>

            <div className="report-controls">
                <div className="control-group" style={{ flex: 2 }}>
                    <label className="control-label">Search Reports</label>
                    <input type="text" className="control-input" placeholder="Search report name or keyword..." />
                </div>
                <div className="control-group">
                    <label className="control-label">Department Flow</label>
                    <select className="control-select">
                        <option>All Departments</option>
                        <option>Sales</option>
                        <option>Finance</option>
                        <option>HR</option>
                        <option>Inventory</option>
                    </select>
                </div>
                <div className="control-group">
                    <label className="control-label">Report Year</label>
                    <select className="control-select">
                        <option>2023</option>
                        <option>2022</option>
                        <option>2021</option>
                    </select>
                </div>
            </div>

            <div className="report-table-wrapper">
                <table className="report-table">
                    <thead>
                        <tr>
                            <th>Report Name</th>
                            <th>Generation Date</th>
                            <th>Status/Size</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reportsList.map((report, idx) => (
                            <tr key={idx}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{ padding: '0.5rem', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-md)' }}>
                                            <FileText size={20} />
                                        </div>
                                        <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{report.title}</span>
                                    </div>
                                </td>
                                <td>{report.date}</td>
                                <td>
                                    {report.status === 'Ready' && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#166534', fontSize: '0.875rem' }}>
                                            <CheckCircle size={16} /> {report.size}
                                        </div>
                                    )}
                                    {report.status === 'Processing' && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#854d0e', fontSize: '0.875rem' }}>
                                            <Clock size={16} /> Generating...
                                        </div>
                                    )}
                                    {report.status === 'Failed' && (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#991b1b', fontSize: '0.875rem' }}>
                                            <AlertCircle size={16} /> Failed
                                        </div>
                                    )}
                                </td>
                                <td style={{ textAlign: 'right' }}>
                                    <button
                                        className="report-download-btn"
                                        disabled={report.status !== 'Ready'}
                                        style={{ opacity: report.status !== 'Ready' ? 0.5 : 1, cursor: report.status !== 'Ready' ? 'not-allowed' : 'pointer' }}
                                    >
                                        <Download size={16} /> Download
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
