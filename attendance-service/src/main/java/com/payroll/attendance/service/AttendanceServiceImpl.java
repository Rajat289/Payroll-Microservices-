package com.payroll.attendance.service;

import com.payroll.attendance.dto.AttendanceDTO;
import com.payroll.attendance.entity.Attendance;
import com.payroll.attendance.repository.AttendanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttendanceServiceImpl implements AttendanceService {

    private final AttendanceRepository attendanceRepository;

    @Override
    public AttendanceDTO addAttendance(AttendanceDTO dto) {
        Attendance attendance = mapToEntity(dto);
        Attendance saved = attendanceRepository.save(attendance);
        return mapToDTO(saved);
    }

    @Override
    public List<AttendanceDTO> getAttendanceByEmployeeId(Long employeeId) {
        List<Attendance> records = attendanceRepository.findByEmployeeId(employeeId);
        return records.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<AttendanceDTO> getAllAttendance() {
        return attendanceRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    // ---- Mapping Helpers ----

    private AttendanceDTO mapToDTO(Attendance attendance) {
        AttendanceDTO dto = new AttendanceDTO();
        dto.setAttendanceId(attendance.getAttendanceId());
        dto.setEmployeeId(attendance.getEmployeeId());
        dto.setTotalDaysPresent(attendance.getTotalDaysPresent());
        dto.setMonth(attendance.getMonth());
        return dto;
    }

    private Attendance mapToEntity(AttendanceDTO dto) {
        Attendance attendance = new Attendance();
        attendance.setEmployeeId(dto.getEmployeeId());
        attendance.setTotalDaysPresent(dto.getTotalDaysPresent());
        attendance.setMonth(dto.getMonth());
        return attendance;
    }
}
