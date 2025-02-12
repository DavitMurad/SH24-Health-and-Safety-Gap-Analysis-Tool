package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.CategoryReport.CategoryReport;
//import com.example.spring_app.Entities.Company_Dir.CompanyRepository;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

public class CategoryReportController {

    class ScoreUpdateDTO{
        Long categoryReportId;
        private int score;

        public int getScore() {
            return score;
        }
        public void setScore(int score) {
            this.score = score;
        }   
    }




    @GetMapping("{companyreport}/updatestatus") //this can be used to update the status of the Report
    public String getMethodName(@RequestParam ScoreUpdateDTO dto) {
       // return companyReport.updateValue(old,new);
        CategoryReport companyReport = companyReportRepository.findById(dto.getCompanyId())
    }
    
}
