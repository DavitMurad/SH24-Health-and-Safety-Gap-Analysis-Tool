package com.example.spring_app.Entities.EvidenceBy;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Point_Dir.Point;


@Repository
public interface EvidenceByRepository extends JpaRepository<EvidenceBy, Long> {
    List<EvidenceBy> findByClientAndCategory(Client client, Category category);
    List<EvidenceBy> findByClientIdAndCategoryIdAndEvaluationPointId(Long clientId, Long categoryId, Long pointId);

}