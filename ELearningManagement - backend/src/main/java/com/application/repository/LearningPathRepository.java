package com.application.repository;

import com.application.model.LearningPath;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LearningPathRepository extends JpaRepository<LearningPath, Integer> {
    List<LearningPath> findByCourseid(String courseid);
}
