package com.payroll.attendance.repository;

import com.payroll.attendance.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    // Find all attendance records for a specific employee
    List<Attendance> findByEmployeeId(Long employeeId);
}
