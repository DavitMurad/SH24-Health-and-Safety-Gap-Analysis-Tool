package com.example.spring_app.Entities.UnifiedEvaluation;

import java.util.List;

public interface ScoreRepository {
    List<Long> findScoresByPointId(Long point_id);
}
