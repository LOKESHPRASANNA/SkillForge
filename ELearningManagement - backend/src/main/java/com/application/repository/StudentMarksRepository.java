package com.application.repository;

import com.application.model.StudentMarks;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentMarksRepository extends JpaRepository<StudentMarks, Integer> {
    List<StudentMarks> findByEmail(String email);
    List<StudentMarks> findByCourseid(String courseid);
    List<StudentMarks> findByTestId(Integer testId);
}
