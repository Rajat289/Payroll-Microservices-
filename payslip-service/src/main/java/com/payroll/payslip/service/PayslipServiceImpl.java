package com.payroll.payslip.service;

import com.payroll.payslip.dto.AttendanceDTO;
import com.payroll.payslip.dto.EmployeeDTO;
import com.payroll.payslip.dto.PayslipResponseDTO;
import com.payroll.payslip.feign.AttendanceFeignClient;
import com.payroll.payslip.feign.EmployeeFeignClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PayslipServiceImpl implements PayslipService {

    private final EmployeeFeignClient employeeFeignClient;
    private final AttendanceFeignClient attendanceFeignClient;

    @Override
    public List<PayslipResponseDTO> generatePayslip(Long employeeId) {

        // Step 1: Fetch employee details from EMPLOYEE-SERVICE
        EmployeeDTO employee = employeeFeignClient.getEmployeeById(employeeId);

        // Step 2: Fetch attendance records from ATTENDANCE-SERVICE
        List<AttendanceDTO> attendanceList = attendanceFeignClient.getAttendanceByEmployeeId(employeeId);

        // Step 3: Calculate salary for each month and build payslip response
        List<PayslipResponseDTO> payslips = attendanceList.stream()
                .map(attendance -> {
                    // Formula: salary = (basicSalary / 30) * totalDaysPresent
                    double calculatedSalary = (employee.getBasicSalary() / 30) * attendance.getTotalDaysPresent();
                    // Round to 2 decimal places
                    calculatedSalary = Math.round(calculatedSalary * 100.0) / 100.0;

                    PayslipResponseDTO payslip = new PayslipResponseDTO();
                    payslip.setEmployeeId(employee.getEmployeeId());
                    payslip.setEmployeeName(employee.getName());
                    payslip.setDepartment(employee.getDepartment());
                    payslip.setDesignation(employee.getDesignation());
                    payslip.setBasicSalary(employee.getBasicSalary());
                    payslip.setTotalDaysPresent(attendance.getTotalDaysPresent());
                    payslip.setMonth(attendance.getMonth());
                    payslip.setCalculatedSalary(calculatedSalary);

                    return payslip;
                })
                .collect(Collectors.toList());

        return payslips;
    }
}
