import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import EmployeeComponent from './components/EmployeeComponent';
import AttendanceComponent from './components/AttendanceComponent';
import PayslipComponent from './components/PayslipComponent';
import './App.css';

function App() {
    return (
        <Router>
            <div className="App">
                <Navbar />
                <Routes>
                    <Route path="/" element={<EmployeeComponent />} />
                    <Route path="/attendance" element={<AttendanceComponent />} />
                    <Route path="/payslip" element={<PayslipComponent />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
