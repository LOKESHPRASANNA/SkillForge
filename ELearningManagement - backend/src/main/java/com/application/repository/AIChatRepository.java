package com.application.repository;

import com.application.model.AiChat;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AIChatRepository extends JpaRepository<AiChat, Integer> {
    List<AiChat> findByUserEmailAndCourseid(String userEmail, String courseid);
}
