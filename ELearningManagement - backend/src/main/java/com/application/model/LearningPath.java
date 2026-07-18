package com.application.model;
import javax.persistence.*;

@Entity
public class LearningPath {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String courseid;
    private String chapterName;
    private Integer sequenceOrder;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getCourseid() { return courseid; }
    public void setCourseid(String courseid) { this.courseid = courseid; }
    public String getChapterName() { return chapterName; }
    public void setChapterName(String chapterName) { this.chapterName = chapterName; }
    public Integer getSequenceOrder() { return sequenceOrder; }
    public void setSequenceOrder(Integer sequenceOrder) { this.sequenceOrder = sequenceOrder; }
}
