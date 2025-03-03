package com.example.spring_app.Entities.ImprovmentAction;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ImprovementActionRepository extends JpaRepository<ImprovementAction, Long> {
    List<ImprovementAction> findByEvaluationPointId(Long pointId);
}