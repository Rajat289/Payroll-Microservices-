import axios from 'axios';

const EMPLOYEE_API = 'http://localhost:8081/api/employees';
const ATTENDANCE_API = 'http://localhost:8082/api/attendance';
const PAYSLIP_API = 'http://localhost:8083/api/payslip';


export const addEmployee = (employee) => {
    return axios.post(EMPLOYEE_API, employee);
};

export const getAllEmployees = () => {
    return axios.get(EMPLOYEE_API);
};

export const getEmployeeById = (id) => {
    return axios.get(`${EMPLOYEE_API}/${id}`);
};

export const updateEmployee = (id, employee) => {
    return axios.put(`${EMPLOYEE_API}/${id}`, employee);
};

export const deleteEmployee = (id) => {
    return axios.delete(`${EMPLOYEE_API}/${id}`);
};


export const addAttendance = (attendance) => {
    return axios.post(ATTENDANCE_API, attendance);
};

export const getAllAttendance = () => {
    return axios.get(ATTENDANCE_API);
};

export const getAttendanceByEmployeeId = (employeeId) => {
    return axios.get(`${ATTENDANCE_API}/employee/${employeeId}`);
};


export const generatePayslip = (employeeId) => {
    return axios.get(`${PAYSLIP_API}/${employeeId}`);
};
