# Microservices Payroll System

A complete microservices-based payroll application built for the Batch4 Practical Test. 
This project uses **Spring Boot**, **Eureka Server**, **OpenFeign**, **MySQL**, and **React**.

## 🏗️ Architecture & Services

The application consists of the following components:

1. **Eureka Server** (`eureka-server` | Port `8761`)
   - Handles service discovery and registration for all backend microservices.

2. **Employee Service** (`employee-service` | Port `8081`)
   - Holds employee details.
   - Connected to MySQL (`payroll_system` database).

3. **Attendance Service** (`attendance-service` | Port `8082`)
   - Holds the monthly attendance of employees.
   - Connected to MySQL (`payroll_system` database).

4. **Payslip Service** (`payslip-service` | Port `8083`)
   - **Orchestration Service**: Uses OpenFeign to fetch data from Employee Service and Attendance Service.
   - Calculates monthly salary using the formula: `(basicSalary / 30) * totalDaysPresent`.
   - Includes **JUnit** and **Mockito** unit tests for the calculation logic.

5. **Payroll Frontend** (`payroll-frontend` | Port `5173`)
   - Built with **React**, **Vite**, **Axios**, and **Bootstrap**.
   - Provides a beginner-friendly UI to Add Employees, Add Attendance, and Generate final Payslips.

## 🚀 How to Run the Project

### Prerequisites
- Java 17
- Node.js & npm
- MySQL Server running on `localhost:3306` with root password `Rajat#328`
- A MySQL database created named `payroll_system`.

### Step-by-Step Startup
*Note: Wait a few seconds between starting each service so Eureka can register them.*

1. **Start Eureka Server**
   ```bash
   cd eureka-server
   mvnw spring-boot:run
   ```
2. **Start Employee Service**
   ```bash
   cd employee-service
   mvnw spring-boot:run
   ```
3. **Start Attendance Service**
   ```bash
   cd attendance-service
   mvnw spring-boot:run
   ```
4. **Start Payslip Service**
   ```bash
   cd payslip-service
   mvnw spring-boot:run
   ```
5. **Start React Frontend**
   ```bash
   cd payroll-frontend
   npm install
   npm run dev
   ```

## 🧪 Testing

To run the required JUnit test case for the Payslip Service:
```bash
cd payslip-service
mvnw test
```
