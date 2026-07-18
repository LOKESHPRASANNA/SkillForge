package com.application.model;
import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Certificate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String email;
    private String courseid;
    private String courseName;
    private Double marksPercentage;
    private String certificateCode;
    private LocalDateTime issuedDate;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getCourseid() { return courseid; }
    public void setCourseid(String courseid) { this.courseid = courseid; }
    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }
    public Double getMarksPercentage() { return marksPercentage; }
    public void setMarksPercentage(Double marksPercentage) { this.marksPercentage = marksPercentage; }
    public String getCertificateCode() { return certificateCode; }
    public void setCertificateCode(String certificateCode) { this.certificateCode = certificateCode; }
    public LocalDateTime getIssuedDate() { return issuedDate; }
    public void setIssuedDate(LocalDateTime issuedDate) { this.issuedDate = issuedDate; }
}
