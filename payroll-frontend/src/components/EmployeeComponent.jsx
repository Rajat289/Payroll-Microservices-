import React, { useState, useEffect } from 'react';
import { addEmployee, getAllEmployees, deleteEmployee } from '../services/ApiService';

function EmployeeComponent() {
    // Form state
    const [name, setName] = useState('');
    const [department, setDepartment] = useState('');
    const [designation, setDesignation] = useState('');
    const [basicSalary, setBasicSalary] = useState('');

    // Employee list
    const [employees, setEmployees] = useState([]);

    // Messages
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    // Load employees on mount
    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await getAllEmployees();
            setEmployees(response.data);
        } catch (err) {
            setError('Failed to fetch employees. Is the Employee Service running?');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        const employee = {
            name,
            department,
            designation,
            basicSalary: parseFloat(basicSalary)
        };

        try {
            await addEmployee(employee);
            setMessage('Employee added successfully!');
            // Clear form
            setName('');
            setDepartment('');
            setDesignation('');
            setBasicSalary('');
            // Refresh list
            fetchEmployees();
        } catch (err) {
            setError('Failed to add employee. Please try again.');
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteEmployee(id);
            setMessage('Employee deleted successfully!');
            fetchEmployees();
        } catch (err) {
            setError('Failed to delete employee.');
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-4">👤 Employee Management</h2>

            {/* Alert Messages */}
            {message && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                    {message}
                    <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
                </div>
            )}
            {error && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                </div>
            )}

            <div className="row">
                {/* Add Employee Form */}
                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-header bg-primary text-white">
                            <h5 className="mb-0">Add Employee</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter name"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Department</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={department}
                                        onChange={(e) => setDepartment(e.target.value)}
                                        placeholder="Enter department"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Designation</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={designation}
                                        onChange={(e) => setDesignation(e.target.value)}
                                        placeholder="Enter designation"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Basic Salary</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={basicSalary}
                                        onChange={(e) => setBasicSalary(e.target.value)}
                                        placeholder="Enter basic salary"
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary w-100">
                                    Add Employee
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Employee List */}
                <div className="col-md-8">
                    <div className="card shadow-sm">
                        <div className="card-header bg-dark text-white">
                            <h5 className="mb-0">Employee List</h5>
                        </div>
                        <div className="card-body">
                            {employees.length === 0 ? (
                                <p className="text-muted text-center">No employees found.</p>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-striped table-hover">
                                        <thead className="table-dark">
                                            <tr>
                                                <th>ID</th>
                                                <th>Name</th>
                                                <th>Department</th>
                                                <th>Designation</th>
                                                <th>Basic Salary</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {employees.map((emp) => (
                                                <tr key={emp.employeeId}>
                                                    <td>{emp.employeeId}</td>
                                                    <td>{emp.name}</td>
                                                    <td>{emp.department}</td>
                                                    <td>{emp.designation}</td>
                                                    <td>₹{emp.basicSalary?.toLocaleString()}</td>
                                                    <td>
                                                        <button
                                                            className="btn btn-danger btn-sm"
                                                            onClick={() => handleDelete(emp.employeeId)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EmployeeComponent;
