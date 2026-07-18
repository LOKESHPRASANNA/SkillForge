-- Insert Mock Tests for courses
INSERT INTO mock_tests (courseid, mock_name, mock_description, difficulty_level, duration_minutes, total_questions) VALUES
('AI001', 'AI Fundamentals Mock Test 1', 'Basic concepts of AI and machine learning', 'Beginner', 30, 10),
('AI001', 'AI Advanced Mock Test', 'Advanced topics in AI and deep learning', 'Advanced', 60, 20),
('CS001', 'Cybersecurity Basics Quiz', 'Test your cybersecurity knowledge', 'Intermediate', 45, 15),
('CC001', 'Cloud Architecture Assessment', 'AWS and Azure cloud solutions', 'Intermediate', 50, 12),
('BD001', 'Big Data Analytics Test', 'Big data technologies and analytics', 'Advanced', 90, 25),
('BC001', 'Blockchain Concepts Mock', 'Blockchain and cryptocurrency basics', 'Advanced', 60, 18),
('IOT001', 'IoT Fundamentals Test', 'IoT basics and applications', 'Beginner', 40, 12),
('WD001', 'Web Development Assessment', 'Full-stack web development concepts', 'Intermediate', 75, 20),
('DEV001', 'DevOps Mastery Test', 'Docker, Kubernetes, and CI/CD', 'Advanced', 90, 25),
('QA001', 'QA Testing Assessment', 'Software testing and QA practices', 'Intermediate', 60, 18);

-- Insert Test Questions for AI001 Mock Test 1
INSERT INTO test_questions (test_id, question_text, question_type, option_a, option_b, option_c, option_d, correct_answer, marks) VALUES
(1, 'What is Machine Learning?', 'MCQ', 'A type of AI that allows machines to learn from data', 'A programming language', 'A database system', 'A network protocol', 'A', 1),
(1, 'Which algorithm is used for classification?', 'MCQ', 'Linear Regression', 'Decision Trees', 'K-Means', 'DBSCAN', 'B', 1),
(1, 'What is overfitting in ML?', 'MCQ', 'Model performs well on training data but poorly on test data', 'Model performs well on both', 'Model is too simple', 'Model has no parameters', 'A', 1),
(1, 'What does ANN stand for?', 'MCQ', 'Artificial Neural Network', 'Applied Numeric Network', 'Advanced Nodal Network', 'Automated Numerical Networks', 'A', 1),
(1, 'Which is a supervised learning algorithm?', 'MCQ', 'K-Means Clustering', 'Support Vector Machine', 'Principal Component Analysis', 'Isolation Forest', 'B', 1);

-- Insert Test Questions for CS001
INSERT INTO test_questions (test_id, question_text, question_type, option_a, option_b, option_c, option_d, correct_answer, marks) VALUES
(3, 'What is encryption?', 'MCQ', 'Hiding data using mathematical algorithms', 'Compressing files', 'Deleting sensitive data', 'Backing up data', 'A', 1),
(3, 'Which is a strong password characteristic?', 'MCQ', 'At least 6 characters', 'Mix of uppercase, lowercase, numbers, and symbols', 'Only numbers', 'Only letters', 'B', 1),
(3, 'What is a firewall?', 'MCQ', 'A physical wall', 'Software/hardware that filters network traffic', 'An antivirus program', 'A backup system', 'B', 1),
(3, 'What does SSL/TLS provide?', 'MCQ', 'Slower connections', 'Secure encrypted communication', 'Better storage', 'Faster downloads', 'B', 1);

-- Insert Learning Path for AI course
INSERT INTO learning_path (courseid, chapter_sequence, chapter_name, video_url, duration_minutes) VALUES
('AI001', 1, 'Introduction to AI', 'https://www.youtube.com/watch?v=AI_intro', 15),
('AI001', 2, 'Machine Learning Basics', 'https://www.youtube.com/watch?v=ML_basics', 20),
('AI001', 3, 'Neural Networks', 'https://www.youtube.com/watch?v=neural_nets', 25),
('AI001', 4, 'Deep Learning Applications', 'https://www.youtube.com/watch?v=deep_learning', 30),
('AI001', 5, 'AI Project Implementation', 'https://www.youtube.com/watch?v=ai_projects', 35);

-- Insert sample student marks
INSERT INTO student_marks (email, test_id, courseid, marks_obtained, total_marks, percentage, status) VALUES
('user@example.com', 1, 'AI001', 9, 10, 90, 'Passed'),
('user@example.com', 3, 'CS001', 11, 15, 73, 'Passed'),
('student1@example.com', 1, 'AI001', 8, 10, 80, 'Passed'),
('student1@example.com', 3, 'CS001', 10, 15, 67, 'Passed');

-- Insert sample certificates
INSERT INTO certificates (email, courseid, course_name, marks_percentage, certificate_code) VALUES
('user@example.com', 'AI001', 'Artificial Intelligence & Machine Learning', 85.5, 'CERT-AI001-2026-001'),
('user@example.com', 'CS001', 'Cybersecurity Fundamentals', 78.3, 'CERT-CS001-2026-001'),
('student1@example.com', 'AI001', 'Artificial Intelligence & Machine Learning', 80.0, 'CERT-AI001-2026-002');
