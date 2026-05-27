package com.payroll.attendance.service;

import com.payroll.attendance.dto.AttendanceDTO;

import java.util.List;

public interface AttendanceService {

    AttendanceDTO addAttendance(AttendanceDTO attendanceDTO);

    List<AttendanceDTO> getAttendanceByEmployeeId(Long employeeId);

    List<AttendanceDTO> getAllAttendance();
}
