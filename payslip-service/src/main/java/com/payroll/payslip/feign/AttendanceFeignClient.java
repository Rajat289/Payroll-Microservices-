package com.payroll.payslip.feign;

import com.payroll.payslip.dto.AttendanceDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "ATTENDANCE-SERVICE")
public interface AttendanceFeignClient {

    @GetMapping("/api/attendance/employee/{employeeId}")
    List<AttendanceDTO> getAttendanceByEmployeeId(@PathVariable("employeeId") Long employeeId);
}
