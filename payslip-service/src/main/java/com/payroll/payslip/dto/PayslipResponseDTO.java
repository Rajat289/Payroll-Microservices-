package com.payroll.payslip.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PayslipResponseDTO {

    private Long employeeId;
    private String employeeName;
    private String department;
    private String designation;
    private Double basicSalary;
    private Integer totalDaysPresent;
    private String month;
    private Double calculatedSalary;
}
