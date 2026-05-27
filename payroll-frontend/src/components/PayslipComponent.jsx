import React, { useState } from 'react';
import { generatePayslip } from '../services/ApiService';

function PayslipComponent() {
    const [employeeId, setEmployeeId] = useState('');
    const [payslips, setPayslips] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGeneratePayslip = async (e) => {
        e.preventDefault();
        setError('');
        setPayslips([]);
        setLoading(true);

        try {
            const response = await generatePayslip(employeeId);
            setPayslips(response.data);
            if (response.data.length === 0) {
                setError('No attendance records found for this employee.');
            }
        } catch (err) {
            if (err.response && err.response.status === 404) {
                setError('Employee not found. Please check the Employee ID.');
            } else {
                setError('Failed to generate payslip. Make sure all services are running.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-4">💰 Payslip Generator</h2>

            {/* Error Message */}
            {error && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                </div>
            )}

            {/* Search Form */}
            <div className="row justify-content-center mb-4">
                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-header bg-warning text-dark">
                            <h5 className="mb-0">Generate Payslip</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleGeneratePayslip}>
                                <div className="mb-3">
                                    <label className="form-label">Employee ID</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={employeeId}
                                        onChange={(e) => setEmployeeId(e.target.value)}
                                        placeholder="Enter Employee ID"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-warning w-100 fw-bold"
                                    disabled={loading}
                                >
                                    {loading ? 'Generating...' : 'Generate Payslip'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payslip Results */}
            {payslips.length > 0 && (
                <div className="row">
                    {payslips.map((payslip, index) => (
                        <div className="col-md-6 mb-4" key={index}>
                            <div className="card shadow border-0">
                                <div className="card-header bg-dark text-white text-center">
                                    <h5 className="mb-0">
                                        📄 Payslip — {payslip.month}
                                    </h5>
                                </div>
                                <div className="card-body">
                                    <table className="table table-bordered mb-0">
                                        <tbody>
                                            <tr>
                                                <th className="bg-light">Employee ID</th>
                                                <td>{payslip.employeeId}</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light">Employee Name</th>
                                                <td>{payslip.employeeName}</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light">Department</th>
                                                <td>{payslip.department}</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light">Designation</th>
                                                <td>{payslip.designation}</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light">Basic Salary</th>
                                                <td>₹{payslip.basicSalary?.toLocaleString()}</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light">Days Present</th>
                                                <td>{payslip.totalDaysPresent} / 30</td>
                                            </tr>
                                            <tr className="table-success">
                                                <th>Calculated Salary</th>
                                                <td className="fw-bold fs-5">
                                                    ₹{payslip.calculatedSalary?.toLocaleString()}
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default PayslipComponent;
