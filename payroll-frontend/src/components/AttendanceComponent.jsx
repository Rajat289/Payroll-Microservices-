import React, { useState, useEffect } from 'react';
import { addAttendance, getAllAttendance } from '../services/ApiService';

function AttendanceComponent() {
    // Form state
    const [employeeId, setEmployeeId] = useState('');
    const [totalDaysPresent, setTotalDaysPresent] = useState('');
    const [month, setMonth] = useState('');

    // Attendance list
    const [attendanceList, setAttendanceList] = useState([]);

    // Messages
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    // Load attendance on mount
    useEffect(() => {
        fetchAttendance();
    }, []);

    const fetchAttendance = async () => {
        try {
            const response = await getAllAttendance();
            setAttendanceList(response.data);
        } catch (err) {
            setError('Failed to fetch attendance. Is the Attendance Service running?');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        const attendance = {
            employeeId: parseInt(employeeId),
            totalDaysPresent: parseInt(totalDaysPresent),
            month
        };

        try {
            await addAttendance(attendance);
            setMessage('Attendance added successfully!');
            // Clear form
            setEmployeeId('');
            setTotalDaysPresent('');
            setMonth('');
            // Refresh list
            fetchAttendance();
        } catch (err) {
            setError('Failed to add attendance. Please try again.');
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-4">📋 Attendance Management</h2>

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
                {/* Add Attendance Form */}
                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-header bg-success text-white">
                            <h5 className="mb-0">Add Attendance</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Employee ID</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={employeeId}
                                        onChange={(e) => setEmployeeId(e.target.value)}
                                        placeholder="Enter employee ID"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Days Present</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={totalDaysPresent}
                                        onChange={(e) => setTotalDaysPresent(e.target.value)}
                                        placeholder="Enter days present"
                                        min="0"
                                        max="31"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Month</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={month}
                                        onChange={(e) => setMonth(e.target.value)}
                                        placeholder="e.g., May-2026"
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-success w-100">
                                    Add Attendance
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Attendance List */}
                <div className="col-md-8">
                    <div className="card shadow-sm">
                        <div className="card-header bg-dark text-white">
                            <h5 className="mb-0">Attendance Records</h5>
                        </div>
                        <div className="card-body">
                            {attendanceList.length === 0 ? (
                                <p className="text-muted text-center">No attendance records found.</p>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-striped table-hover">
                                        <thead className="table-dark">
                                            <tr>
                                                <th>ID</th>
                                                <th>Employee ID</th>
                                                <th>Days Present</th>
                                                <th>Month</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {attendanceList.map((att) => (
                                                <tr key={att.attendanceId}>
                                                    <td>{att.attendanceId}</td>
                                                    <td>{att.employeeId}</td>
                                                    <td>{att.totalDaysPresent}</td>
                                                    <td>{att.month}</td>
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

export default AttendanceComponent;
