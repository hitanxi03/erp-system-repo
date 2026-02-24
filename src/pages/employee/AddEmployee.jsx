import React, { useState } from 'react';
import { UserPlus, Save, X } from 'lucide-react';
import './EmployeeModule.css';

export default function AddEmployee() {
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', phone: '',
        role: '', department: '', joinDate: '', salary: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock save implementation
        console.log("Saving new employee:", formData);
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ firstName: '', lastName: '', email: '', phone: '', role: '', department: '', joinDate: '', salary: '' });
        }, 3000);
    };

    return (
        <div className="employee-container">
            <div className="employee-header">
                <div>
                    <h1 className="employee-title">Add New Employee</h1>
                    <p className="employee-subtitle">Enter the details of the new hire to add them to the system directory.</p>
                </div>
            </div>

            {isSubmitted && (
                <div style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#dcfce7', color: '#166534', borderRadius: 'var(--radius-md)', border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <UserPlus size={20} />
                    <strong>Success!</strong> Employee profile created successfully.
                </div>
            )}

            <div className="employee-form-container">
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label">First Name</label>
                            <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="form-input" placeholder="e.g. John" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Last Name</label>
                            <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="form-input" placeholder="e.g. Doe" />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input required type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" placeholder="john.doe@company.com" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Phone Number</label>
                            <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-input" placeholder="+1 (555) 000-0000" />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Department</label>
                            <select required name="department" value={formData.department} onChange={handleChange} className="form-select">
                                <option value="" disabled>Select Department</option>
                                <option value="Engineering">Engineering</option>
                                <option value="Sales">Sales & Marketing</option>
                                <option value="HR">Human Resources</option>
                                <option value="Finance">Finance</option>
                                <option value="Support">Customer Support</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Job Role / Title</label>
                            <input required type="text" name="role" value={formData.role} onChange={handleChange} className="form-input" placeholder="e.g. Senior Developer" />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Join Date</label>
                            <input required type="date" name="joinDate" value={formData.joinDate} onChange={handleChange} className="form-input" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Annual Salary ($)</label>
                            <input required type="number" name="salary" value={formData.salary} onChange={handleChange} className="form-input" placeholder="e.g. 85000" />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="text-btn flex items-center gap-2" onClick={() => setFormData({ firstName: '', lastName: '', email: '', phone: '', role: '', department: '', joinDate: '', salary: '' })}>
                            <X size={18} /> Cancel
                        </button>
                        <button type="submit" className="primary-btn flex items-center gap-2">
                            <Save size={18} /> Save Employee
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
