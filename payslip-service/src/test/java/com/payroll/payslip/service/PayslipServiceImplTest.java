package com.payroll.payslip.service;

import com.payroll.payslip.dto.AttendanceDTO;
import com.payroll.payslip.dto.EmployeeDTO;
import com.payroll.payslip.dto.PayslipResponseDTO;
import com.payroll.payslip.feign.AttendanceFeignClient;
import com.payroll.payslip.feign.EmployeeFeignClient;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

public class PayslipServiceImplTest {

    // 1. Mock objects
    @Mock
    private EmployeeFeignClient employeeFeignClient;

    @Mock
    private AttendanceFeignClient attendanceFeignClient;

    @InjectMocks
    private PayslipServiceImpl payslipService;

    private EmployeeDTO mockEmployee;
    private AttendanceDTO mockAttendance;

    @BeforeEach
    public void setUp() {
        // 2. Mockito setup
        MockitoAnnotations.openMocks(this);

        // Setup mock employee data
        mockEmployee = new EmployeeDTO();
        mockEmployee.setEmployeeId(1L);
        mockEmployee.setName("Rajat Sharma");
        mockEmployee.setDepartment("Engineering");
        mockEmployee.setDesignation("Software Developer");
        mockEmployee.setBasicSalary(60000.0);

        // Setup mock attendance data
        mockAttendance = new AttendanceDTO();
        mockAttendance.setAttendanceId(101L);
        mockAttendance.setEmployeeId(1L);
        mockAttendance.setTotalDaysPresent(25);
        mockAttendance.setMonth("May-2026");
    }

    // Combines Requirements: 1. Successful salary calculation, 2. Correct employee data, 3. Correct attendance data, 4. Correct payslip generation
    @Test
    public void testGeneratePayslip_Success() {
        // 3. Mock API responses
        when(employeeFeignClient.getEmployeeById(1L)).thenReturn(mockEmployee);
        when(attendanceFeignClient.getAttendanceByEmployeeId(1L)).thenReturn(Arrays.asList(mockAttendance));

        // Call the actual service
        List<PayslipResponseDTO> response = payslipService.generatePayslip(1L);

        // 4. Assertions
        assertNotNull(response);
        assertEquals(1, response.size());

        PayslipResponseDTO payslip = response.get(0);

        // Verify correct employee data retrieval
        assertEquals(1L, payslip.getEmployeeId());
        assertEquals("Rajat Sharma", payslip.getEmployeeName());
        assertEquals("Engineering", payslip.getDepartment());
        assertEquals("Software Developer", payslip.getDesignation());
        assertEquals(60000.0, payslip.getBasicSalary());

        // Verify correct attendance data retrieval
        assertEquals(25, payslip.getTotalDaysPresent());
        assertEquals("May-2026", payslip.getMonth());

        // Verify successful salary calculation: (60000 / 30) * 25 = 50000.0
        double expectedSalary = (60000.0 / 30) * 25;
        assertEquals(expectedSalary, payslip.getCalculatedSalary());

        // Verify Feign clients were called exactly once
        verify(employeeFeignClient, times(1)).getEmployeeById(1L);
        verify(attendanceFeignClient, times(1)).getAttendanceByEmployeeId(1L);
    }

    // Requirement: 5. Employee not found scenario
    @Test
    public void testGeneratePayslip_EmployeeNotFound() {
        // Mock exception when employee is not found
        when(employeeFeignClient.getEmployeeById(99L)).thenThrow(new RuntimeException("Employee not found"));

        // Assert that the exception is thrown
        assertThrows(RuntimeException.class, () -> {
            payslipService.generatePayslip(99L);
        });

        // Verify attendance client was NEVER called since it failed at the employee step
        verify(employeeFeignClient, times(1)).getEmployeeById(99L);
        verify(attendanceFeignClient, times(0)).getAttendanceByEmployeeId(99L);
    }

    // Requirement: 6. Attendance not found scenario
    @Test
    public void testGeneratePayslip_AttendanceNotFound() {
        // Mock Employee found, but Attendance returns empty list
        when(employeeFeignClient.getEmployeeById(2L)).thenReturn(mockEmployee);
        when(attendanceFeignClient.getAttendanceByEmployeeId(2L)).thenReturn(Collections.emptyList());

        // Call the service
        List<PayslipResponseDTO> response = payslipService.generatePayslip(2L);

        // Assertions: Should return an empty list of payslips
        assertNotNull(response);
        assertTrue(response.isEmpty());

        // Verify both clients were called
        verify(employeeFeignClient, times(1)).getEmployeeById(2L);
        verify(attendanceFeignClient, times(1)).getAttendanceByEmployeeId(2L);
    }
}
