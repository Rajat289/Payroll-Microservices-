package com.payroll.payslip.controller;

import com.payroll.payslip.dto.PayslipResponseDTO;
import com.payroll.payslip.service.PayslipService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/payslip")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class PayslipController {

    private final PayslipService payslipService;

    // GET - Generate Payslip for an Employee
    @GetMapping("/{employeeId}")
    public ResponseEntity<List<PayslipResponseDTO>> getPayslip(@PathVariable Long employeeId) {
        List<PayslipResponseDTO> payslips = payslipService.generatePayslip(employeeId);
        return ResponseEntity.ok(payslips);
    }
}
