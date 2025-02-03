package com.example.spring_app.Entities.PointCategoryReport_Dir;

import com.example.spring_app.Entities.CategoryReport.CategoryReport;
import com.example.spring_app.Entities.CategoryReport.CategoryReportKey;
import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Company_Dir.Company;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Report_Dir.Report;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinColumns;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;

@Entity
public class PointCategoryReport {

    @EmbeddedId
    PointCategoryReportKey id;
    
    @ManyToOne
    @MapsId("companyId")
    @JoinColumn(name = "company_id")
    Company company;

    @ManyToOne
    @MapsId("reportId")
    @JoinColumn(name = "report_id")
    Report report;

    @ManyToOne
    @MapsId("categoryId")
    @JoinColumn(name = "category_id")
    Category category;

    @ManyToOne
    @MapsId("pointId")
    @JoinColumn(name = "point_id")
    Point point;

    int result;

    //these will be slugs to the pages which contains information about these
    //still thinking about how to properly represent this information
    String improvAction;
    String evidenceBy;
    
}
