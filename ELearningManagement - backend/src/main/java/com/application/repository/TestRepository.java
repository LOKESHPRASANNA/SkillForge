package com.application.repository;

import com.application.model.Test;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TestRepository extends JpaRepository<Test, Integer> {
    List<Test> findByCourseId(String courseId);
}
