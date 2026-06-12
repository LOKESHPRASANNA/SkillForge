package com.application.services;

import com.application.model.*;
import com.application.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.time.LocalDateTime;

@Service
public class AssessmentService {

    @Autowired
    private TestRepository testRepository;

    @Autowired
    private TestQuestionRepository testQuestionRepository;

    @Autowired
    private StudentMarksRepository studentMarksRepository;

    @Autowired
    private CertificateRepository certificateRepository;

    @Autowired
    private AIChatRepository aiChatRepository;

    @Autowired
    private LearningPathRepository learningPathRepository;

    // Test Management
    public List<Test> getAllTests() {
        return testRepository.findAll();
    }

    public Optional<Test> getTestById(Integer testId) {
        return testRepository.findById(testId);
    }

    public List<Test> getTestsByCourse(String courseId) {
        return testRepository.findByCourseId(courseId);
    }

    public Test createTest(Test test) {
        return testRepository.save(test);
    }

    // Test Questions
    public List<TestQuestion> getTestQuestions(Integer testId) {
        return testQuestionRepository.findByTestId(testId);
    }

    public TestQuestion addQuestion(TestQuestion question) {
        return testQuestionRepository.save(question);
    }

    // Student Marks
    public StudentMarks submitTest(StudentMarks marks) {
        marks.setSubmittedDate(LocalDateTime.now());
        marks.setStatus(marks.getPercentage() >= 70 ? "Passed" : "Failed");
        return studentMarksRepository.save(marks);
    }

    public Optional<StudentMarks> getMarksById(Integer marksId) {
        return studentMarksRepository.findById(marksId);
    }

    public List<StudentMarks> getStudentMarks(String email) {
        return studentMarksRepository.findByEmail(email);
    }

    public List<StudentMarks> getMarksForCourse(String courseId) {
        return studentMarksRepository.findByCourseid(courseId);
    }

    public List<StudentMarks> getMarksForTest(Integer testId) {
        return studentMarksRepository.findByTestId(testId);
    }

    // Certificates
    public Certificate issueCertificate(String email, String courseId, String courseName, double percentage) {
        String certificateCode = generateCertificateCode(courseId);
        Certificate cert = new Certificate();
        cert.setEmail(email);
        cert.setCourseid(courseId);
        cert.setCourseName(courseName);
        cert.setMarksPercentage(percentage);
        cert.setCertificateCode(certificateCode);
        cert.setIssuedDate(LocalDateTime.now());
        return certificateRepository.save(cert);
    }

    public List<Certificate> getStudentCertificates(String email) {
        return certificateRepository.findByEmail(email);
    }

    private String generateCertificateCode(String courseId) {
        long timestamp = System.currentTimeMillis();
        return "CERT-" + courseId + "-" + timestamp;
    }

    // AI Chat
    public AiChat sendChatMessage(String userEmail, String courseId, String message) {
        AiChat chat = new AiChat();
        chat.setUserEmail(userEmail);
        chat.setCourseid(courseId);
        chat.setUserMessage(message);
        // Simple AI response (can be enhanced with actual AI/ML model)
        chat.setAiResponse(generateAiResponse(message, courseId));
        chat.setMessageDate(LocalDateTime.now());
        return aiChatRepository.save(chat);
    }

    public List<AiChat> getChatHistory(String userEmail, String courseId) {
        return aiChatRepository.findByUserEmailAndCourseid(userEmail, courseId);
    }

    private String generateAiResponse(String message, String courseId) {
        // This is a simplified response. Can be enhanced with NLP/AI
        if (message.toLowerCase().contains("help") || message.toLowerCase().contains("how")) {
            return "I'm here to help! Please ask specific questions about the course content, and I'll provide detailed explanations and examples.";
        } else if (message.toLowerCase().contains("what") || message.toLowerCase().contains("define")) {
            return "Great question! Let me explain the key concepts related to your query. Could you please provide more specific details about what you'd like to know?";
        } else if (message.toLowerCase().contains("practice") || message.toLowerCase().contains("exercise")) {
            return "Practice is important! I recommend going through the learning modules and taking mock tests to reinforce your understanding.";
        }
        return "Thank you for your question. This is an important topic in the course. I recommend reviewing the course materials and trying the practice problems to deepen your understanding.";
    }

    // Learning Path
    public List<LearningPath> getLearningPath(String courseId) {
        return learningPathRepository.findByCourseid(courseId);
    }

    public LearningPath addChapterToPath(LearningPath chapter) {
        return learningPathRepository.save(chapter);
    }

    // Dashboard Statistics
    public AssessmentStats getStudentStats(String email) {
        List<StudentMarks> allMarks = studentMarksRepository.findByEmail(email);
        List<Certificate> certificates = certificateRepository.findByEmail(email);
        
        AssessmentStats stats = new AssessmentStats();
        stats.setTotalTestsTaken(allMarks.size());
        stats.setTestsPassed((int) allMarks.stream().filter(m -> m.getStatus().equals("Passed")).count());
        stats.setCertificatesEarned(certificates.size());
        
        if (!allMarks.isEmpty()) {
            double avgPercentage = allMarks.stream()
                .mapToDouble(StudentMarks::getPercentage)
                .average()
                .orElse(0.0);
            stats.setAveragePercentage(Math.round(avgPercentage * 100.0) / 100.0);
        }
        
        return stats;
    }
}
