package com.example.spring_app.Controllers;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportRepository;
import com.example.spring_app.Entities.CategoryReport.CategoryReportKey;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportKey;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;



@RestController
@RequestMapping("/api/companyreports")
@CrossOrigin(origins = "http://localhost:3000")
public class PointController {

    @Autowired
    PointCategoryReportRepository pcrRepository;


    @GetMapping("{adminId}/{companyId}/{reportId}/{catId}/{pointId}")
    int findScore(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable Long catId, @PathVariable Long pointId, @PathVariable int result){
       PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId, reportId, pointId, adminId);
        PointCategoryReport pcr = (PointCategoryReport) pcrRepository.findById(key).get();
        return pcr.getResult();
    }

    @PostMapping("/{adminId}/{id}/{result}")
    public void updateScore(@PathVariable Long adminId, @PathVariable PointCategoryReportKey id, @PathVariable int result){
       pcrRepository.updateResult(id, result);
    }
    
    @PostMapping("/{adminId}/{companyId}/{reportId}/{catId}/{pointId}/{result}")
    public void updateScore(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable Long catId, @PathVariable Long pointId, @PathVariable int result){
       PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId, reportId, pointId, adminId);
        pcrRepository.updateResult(key, result);
    }
    
}
