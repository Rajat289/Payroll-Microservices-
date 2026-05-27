package com.payroll.attendance.controller;

import com.payroll.attendance.dto.AttendanceDTO;
import com.payroll.attendance.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    // POST - Add Attendance
    @PostMapping
    public ResponseEntity<AttendanceDTO> addAttendance(@RequestBody AttendanceDTO attendanceDTO) {
        AttendanceDTO created = attendanceService.addAttendance(attendanceDTO);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // GET - Attendance by Employee ID
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<AttendanceDTO>> getAttendanceByEmployeeId(@PathVariable Long employeeId) {
        List<AttendanceDTO> records = attendanceService.getAttendanceByEmployeeId(employeeId);
        return ResponseEntity.ok(records);
    }

    // GET - All Attendance Records
    @GetMapping
    public ResponseEntity<List<AttendanceDTO>> getAllAttendance() {
        List<AttendanceDTO> records = attendanceService.getAllAttendance();
        return ResponseEntity.ok(records);
    }
}
