package com.application.controller;

import com.application.model.*;
import com.application.services.AssessmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/assessment")
@CrossOrigin(origins = "http://localhost:4200")
public class AssessmentController {

    @Autowired
    private AssessmentService assessmentService;

    // Test Endpoints
    @GetMapping("/tests")
    public ResponseEntity<List<Test>> getAllTests() {
        List<Test> tests = assessmentService.getAllTests();
        return ResponseEntity.ok(tests);
    }

    @GetMapping("/tests/{testId}")
    public ResponseEntity<?> getTestById(@PathVariable Integer testId) {
        Optional<Test> test = assessmentService.getTestById(testId);
        if (test.isPresent()) {
            return ResponseEntity.ok(test.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Test not found");
    }

    @GetMapping("/tests/course/{courseId}")
    public ResponseEntity<List<Test>> getTestsByCourse(@PathVariable String courseId) {
        List<Test> tests = assessmentService.getTestsByCourse(courseId);
        return ResponseEntity.ok(tests);
    }

    @PostMapping("/tests")
    public ResponseEntity<Test> createTest(@RequestBody Test test) {
        Test createdTest = assessmentService.createTest(test);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdTest);
    }

    // Test Questions Endpoints
    @GetMapping("/questions/{testId}")
    public ResponseEntity<List<TestQuestion>> getTestQuestions(@PathVariable Integer testId) {
        List<TestQuestion> questions = assessmentService.getTestQuestions(testId);
        return ResponseEntity.ok(questions);
    }

    @PostMapping("/questions")
    public ResponseEntity<TestQuestion> addQuestion(@RequestBody TestQuestion question) {
        TestQuestion savedQuestion = assessmentService.addQuestion(question);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedQuestion);
    }

    // Student Marks Endpoints
    @PostMapping("/marks/submit")
    public ResponseEntity<StudentMarks> submitTest(@RequestBody StudentMarks marks) {
        StudentMarks submittedMarks = assessmentService.submitTest(marks);
        
        // Issue certificate if passed
        if (submittedMarks.getPercentage() >= 70 && submittedMarks.getStatus().equals("Passed")) {
            assessmentService.issueCertificate(
                submittedMarks.getEmail(),
                submittedMarks.getCourseid(),
                "Course", // This would be replaced with actual course name
                submittedMarks.getPercentage()
            );
        }
        
        return ResponseEntity.status(HttpStatus.CREATED).body(submittedMarks);
    }

    @GetMapping("/marks/{marksId}")
    public ResponseEntity<?> getMarksById(@PathVariable Integer marksId) {
        Optional<StudentMarks> marks = assessmentService.getMarksById(marksId);
        if (marks.isPresent()) {
            return ResponseEntity.ok(marks.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Marks record not found");
    }

    @GetMapping("/marks/student/{email}")
    public ResponseEntity<List<StudentMarks>> getStudentMarks(@PathVariable String email) {
        List<StudentMarks> marks = assessmentService.getStudentMarks(email);
        return ResponseEntity.ok(marks);
    }

    @GetMapping("/marks/course/{courseId}")
    public ResponseEntity<List<StudentMarks>> getMarksForCourse(@PathVariable String courseId) {
        List<StudentMarks> marks = assessmentService.getMarksForCourse(courseId);
        return ResponseEntity.ok(marks);
    }

    @GetMapping("/marks/test/{testId}")
    public ResponseEntity<List<StudentMarks>> getMarksForTest(@PathVariable Integer testId) {
        List<StudentMarks> marks = assessmentService.getMarksForTest(testId);
        return ResponseEntity.ok(marks);
    }

    // Certificates Endpoints
    @PostMapping("/certificates")
    public ResponseEntity<Certificate> issueCertificate(@RequestParam String email, @RequestParam String courseId, 
                                                        @RequestParam String courseName, @RequestParam double percentage) {
        Certificate certificate = assessmentService.issueCertificate(email, courseId, courseName, percentage);
        return ResponseEntity.status(HttpStatus.CREATED).body(certificate);
    }

    @GetMapping("/certificates/{email}")
    public ResponseEntity<List<Certificate>> getStudentCertificates(@PathVariable String email) {
        List<Certificate> certificates = assessmentService.getStudentCertificates(email);
        return ResponseEntity.ok(certificates);
    }

    // AI Chat Endpoints
    @PostMapping("/chat")
    public ResponseEntity<AiChat> sendMessage(@RequestBody AiChat chatRequest) {
        AiChat response = assessmentService.sendChatMessage(
            chatRequest.getUserEmail(),
            chatRequest.getCourseid(),
            chatRequest.getUserMessage()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/chat/{email}/{courseId}")
    public ResponseEntity<List<AiChat>> getChatHistory(@PathVariable String email, @PathVariable String courseId) {
        List<AiChat> history = assessmentService.getChatHistory(email, courseId);
        return ResponseEntity.ok(history);
    }

    // Learning Path Endpoints
    @GetMapping("/learning-path/{courseId}")
    public ResponseEntity<List<LearningPath>> getLearningPath(@PathVariable String courseId) {
        List<LearningPath> path = assessmentService.getLearningPath(courseId);
        return ResponseEntity.ok(path);
    }

    @PostMapping("/learning-path")
    public ResponseEntity<LearningPath> addChapterToPath(@RequestBody LearningPath chapter) {
        LearningPath savedChapter = assessmentService.addChapterToPath(chapter);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedChapter);
    }

    // Dashboard Statistics
    @GetMapping("/stats/{email}")
    public ResponseEntity<AssessmentStats> getStudentStats(@PathVariable String email) {
        AssessmentStats stats = assessmentService.getStudentStats(email);
        return ResponseEntity.ok(stats);
    }
}
