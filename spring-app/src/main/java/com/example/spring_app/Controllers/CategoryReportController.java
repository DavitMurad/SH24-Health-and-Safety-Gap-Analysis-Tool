package com.example.spring_app.Controllers;

import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.CategoryReport.CategoryReportKey;
//import com.example.spring_app.Entities.Company_Dir.CompanyRepository;
import com.example.spring_app.Entities.CategoryReport.CategoryReportRepository;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportKey;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

public class CategoryReportController {

    @Autowired
    CategoryReportRepository crRepository;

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

    @PostMapping("/{adminId}/{companyId}}/{reportId}/{catId}/{result}")
    public void updateScore(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable Long catId, @PathVariable int result){
       CategoryReportKey key = new CategoryReportKey(catId, reportId, companyId);
        crRepository.updateScore(key, result);
    }




    //@GetMapping("{companyreport}/updatestatus") //this can be used to update the status of the Report
    //public String getMethodName(@RequestParam ScoreUpdateDTO dto) {
       // return companyReport.updateValue(old,new);
     //   CategoryReport companyReport = companyReportRepository.findById(dto.getCompanyId())
   // }
    
}
