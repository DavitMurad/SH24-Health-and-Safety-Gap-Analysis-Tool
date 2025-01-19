package com.example.spring_app.Entities.Graph_Dir;

import com.example.spring_app.Entities.Report_Dir.Report;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;


////// PieChart, Or other graph representations?

@Entity
public class Graph {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String xLabel;
    private String yLabel;
    private String xAxis;
    private String yAxis;
    private String data;
    private String graphTitle;

     @ManyToOne
    @JoinColumn(name = "report_id")
    private Report report;

    public Graph() {}

    public Graph(String xLabel, String yLabel, String xAxis, String yAxis, String data, String graphTitle) {
        this.xAxis = xAxis;
        this.yAxis = yAxis;
        this.data = data;
        this.graphTitle = graphTitle;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getxLabel() {
        return xLabel;
    }

    public void setxLabel(String xLabel) {
        this.xLabel = xLabel;
    }
    public String getyLabel() {
        return yLabel;
    }

    public void setyLabel(String yLabel) {
        this.yLabel = yLabel;
    }

    public String getxAxis() {
        return xAxis;
    }

    public void setxAxis(String xAxis) {
        this.xAxis = xAxis;
    }

    public String getyAxis() {
        return yAxis;
    }

    public void setyAxis(String yAxis) {
        this.yAxis = yAxis;
    }

    public String getData() {
        return data;
    }

    public void setData(String data) {
        this.data = data;
    }

    public String getGraphTitle() {
        return graphTitle;
    }

    public void setGraphTitle(String graphTitle) {
        this.graphTitle = graphTitle;
    }
}