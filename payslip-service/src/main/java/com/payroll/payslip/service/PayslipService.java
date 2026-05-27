package com.payroll.payslip.service;

import com.payroll.payslip.dto.PayslipResponseDTO;

import java.util.List;

public interface PayslipService {

    List<PayslipResponseDTO> generatePayslip(Long employeeId);
}
