package com.example.spring_app.Entities.EvidenceBy;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Point_Dir.Point;


@Repository
public interface EvidenceByRepository extends JpaRepository<EvidenceBy, Long> {
    List<EvidenceBy> findByClientId(Long clientId);

    List<EvidenceBy> findByCategoryId(Long categoryId);

    List<EvidenceBy> findByEvaluationPointId(Long pointId);

    Optional<EvidenceBy> findTopByEvaluationPointIdOrderBySubmittedAtDesc(Long pointId);


}