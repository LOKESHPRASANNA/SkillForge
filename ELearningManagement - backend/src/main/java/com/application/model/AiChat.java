package com.application.model;
import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
public class AiChat {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String userEmail;
    private String courseid;
    private String userMessage;
    private String aiResponse;
    private LocalDateTime messageDate;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }
    public String getCourseid() { return courseid; }
    public void setCourseid(String courseid) { this.courseid = courseid; }
    public String getUserMessage() { return userMessage; }
    public void setUserMessage(String userMessage) { this.userMessage = userMessage; }
    public String getAiResponse() { return aiResponse; }
    public void setAiResponse(String aiResponse) { this.aiResponse = aiResponse; }
    public LocalDateTime getMessageDate() { return messageDate; }
    public void setMessageDate(LocalDateTime messageDate) { this.messageDate = messageDate; }
}
