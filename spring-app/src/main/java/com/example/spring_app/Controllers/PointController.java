package com.example.spring_app.Controllers;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportRepository;
import com.example.spring_app.Entities.CategoryReport.CategoryReportKey;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReport;
import com.example.spring_app.Entities.PointCategoryReport_Dir.PointCategoryReportKey;

import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Point_Dir.PointRepository;

import jakarta.annotation.PostConstruct;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;



@RestController
@RequestMapping("/api/point")
@CrossOrigin(origins = "http://localhost:3000")
public class PointController {

    @Autowired
    PointCategoryReportRepository pcrRepository;

    @Autowired
    PointRepository pointRepository;

    @Autowired
    CategoryRepository catRepository;

    @GetMapping("{adminId}/{companyId}/{reportId}/{catId}/{pointId}")
    int findScore(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable Long catId, @PathVariable Long pointId, @PathVariable int result){
       PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId, reportId, pointId, adminId);
        PointCategoryReport pcr = (PointCategoryReport) pcrRepository.findById(key).get();
        return pcr.getResult();
    }

    @GetMapping("{categoryId}/questions")
    List<Point> getCategoryQuestions(@PathVariable Long categoryId){
        List<Point> questionList = pointRepository.findByCategoryId(categoryId);
        return questionList;
    }

    @GetMapping("/{adminId}/{companyId}/{reportId}/{catSlug}/scores")
    List<Integer> getScoresForCategory(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable String catSlug) {
        Category cat = catRepository.findBySlug(catSlug);
        List<PointCategoryReport> points = pcrRepository.findByAdminIdAndCategoryIdAndCompanyIdAndReportId(adminId, cat.getId(), companyId, reportId);
        List<Integer> results = new ArrayList<>();
        for (PointCategoryReport p:points){
            results.add(p.getResult());
        }
        return results;
    }

    @GetMapping("{adminId}/{companyId}/{reportId}/{catId}/{pointTitle}/score")
    Integer  getSpecificScore(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable Long catId, @PathVariable String pointTitle) {
        Point point = pointRepository.findByTitle(pointTitle);
        Long pointId = point.getId();
        PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId, reportId, pointId, adminId);
        Optional pcr =  pcrRepository.findById(key);
        if (pcr == null){
            return -1;
        }
        else{
            return ((PointCategoryReport) pcr.orElse(new PointCategoryReport())).getResult();
        }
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

    @PostMapping("/{adminId}/{companyId}/{reportId}/{catSlug}")
    public void updateScores(@PathVariable Long adminId, @PathVariable Long companyId, @PathVariable Long reportId, @PathVariable String catSlug, @RequestBody Map<String, Map<String,String>> ratingSelections){
        Map<String,Integer> scoreConversion = new HashMap<>();
        scoreConversion.put("exceptional",5);
        scoreConversion.put("good",4);
        scoreConversion.put("basic",3);
        scoreConversion.put("needs-improvement",2);
        scoreConversion.put("unsatisfactory",1);
        Map<String,String> slugsMap = new HashMap<>();
        slugsMap.put("H&S Policy", "policy");
        slugsMap.put("H&S Management", "management");
        slugsMap.put("H&S Documented System", "documentedsystem");
        slugsMap.put("H&S Meetings", "meetings");
        slugsMap.put("H&S Performance Measurement", "performancemeasurement");
        slugsMap.put("H&S Committee & Representatives", "committeerepresentatives");
        slugsMap.put("H&S Incident Investigation Process", "investigationprocess");
        slugsMap.put("H&S Incident Reporting Process", "incidentreporting");
        slugsMap.put("H&S Training Plan", "trainingplan");
        slugsMap.put("Risk Management Process", "riskmanagementprocess");
        slugsMap.put("H&S Audit & Inspection Process", "auditinspectionprocess");
        slugsMap.put("H&S Improvement Planning", "improvementprocess");
        System.out.println(catRepository.count());
        for (Map.Entry<String,Map<String,String>> category: ratingSelections.entrySet()){
            Map<String,String> results = category.getValue();
            Category cat = catRepository.findBySlug(catSlug);
            Long catId = cat.getId();
            System.out.println(category.getKey());
            Category c2 = catRepository.findBySlug(slugsMap.get(category.getKey()));
            List<Point> points = cat.getQuestions();
            if (catId == c2.getId()){
            int counter = 0;
            for (Map.Entry<String,String> result: results.entrySet()){
                Integer resultInt = scoreConversion.get(result.getValue());
                //System.out.println(result.getKey());
                for (Point p: points){
                    System.out.println(p.getTitle());
                }
                //Point point = points.get(counter);
                //System.out.println(point.getTitle());
                //PointCategoryReportKey key = new PointCategoryReportKey(companyId, catId, reportId, point.getId(), adminId);
                //pcrRepository.updateResult(key, resultInt);
            }
        }
        }

    }
    
}
