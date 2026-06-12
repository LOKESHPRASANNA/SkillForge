-- Insert Tests (for test_questions)
INSERT INTO test (courseid, test_name, test_description, total_questions, passing_percentage, test_type) VALUES
('AI001', 'AI Fundamentals Quiz', 'Basic AI and ML concepts assessment', 5, 70, 'Assessment'),
('CS001', 'Cybersecurity Basics', 'Cybersecurity fundamentals test', 4, 70, 'Assessment');

-- Insert Test Questions for AI001
INSERT INTO test_questions (test_id, question_text, question_type, option_a, option_b, option_c, option_d, correct_answer, marks) VALUES
(1, 'What is Machine Learning?', 'MCQ', 'A type of AI that allows machines to learn from data', 'A programming language', 'A database system', 'A network protocol', 'A', 1),
(1, 'Which algorithm is used for classification?', 'MCQ', 'Linear Regression', 'Decision Trees', 'K-Means', 'DBSCAN', 'B', 1),
(1, 'What is overfitting in ML?', 'MCQ', 'Model performs well on training data but poorly on test data', 'Model performs well on both', 'Model is too simple', 'Model has no parameters', 'A', 1),
(1, 'What does ANN stand for?', 'MCQ', 'Artificial Neural Network', 'Applied Numeric Network', 'Advanced Nodal Network', 'Automated Numerical Networks', 'A', 1),
(1, 'Which is a supervised learning algorithm?', 'MCQ', 'K-Means Clustering', 'Support Vector Machine', 'Principal Component Analysis', 'Isolation Forest', 'B', 1);

-- Insert Test Questions for CS001
INSERT INTO test_questions (test_id, question_text, question_type, option_a, option_b, option_c, option_d, correct_answer, marks) VALUES
(2, 'What is encryption?', 'MCQ', 'Hiding data using mathematical algorithms', 'Compressing files', 'Deleting sensitive data', 'Backing up data', 'A', 1),
(2, 'Which is a strong password characteristic?', 'MCQ', 'At least 6 characters', 'Mix of uppercase, lowercase, numbers, and symbols', 'Only numbers', 'Only letters', 'B', 1),
(2, 'What is a firewall?', 'MCQ', 'A physical wall', 'Software/hardware that filters network traffic', 'An antivirus program', 'A backup system', 'B', 1),
(2, 'What does SSL/TLS provide?', 'MCQ', 'Slower connections', 'Secure encrypted communication', 'Better storage', 'Faster downloads', 'B', 1);

-- Insert Learning Path for AI course
INSERT INTO learning_path (courseid, chapter_sequence, chapter_name, video_url, duration_minutes) VALUES
('AI001', 1, 'Introduction to AI', 'https://www.youtube.com/watch?v=AI_intro', 15),
('AI001', 2, 'Machine Learning Basics', 'https://www.youtube.com/watch?v=ML_basics', 20),
('AI001', 3, 'Neural Networks', 'https://www.youtube.com/watch?v=neural_nets', 25),
('AI001', 4, 'Deep Learning Applications', 'https://www.youtube.com/watch?v=deep_learning', 30),
('AI001', 5, 'AI Project Implementation', 'https://www.youtube.com/watch?v=ai_projects', 35);

-- Insert sample student marks
INSERT INTO student_marks (email, test_id, courseid, marks_obtained, total_marks, percentage, status) VALUES
('user@example.com', 1, 'AI001', 5, 5, 100, 'Passed'),
('user@example.com', 2, 'CS001', 4, 4, 100, 'Passed'),
('student1@example.com', 1, 'AI001', 4, 5, 80, 'Passed'),
('student1@example.com', 2, 'CS001', 3, 4, 75, 'Passed');

-- Insert sample certificates
INSERT INTO certificates (email, courseid, course_name, marks_percentage, certificate_code) VALUES
('user@example.com', 'AI001', 'Artificial Intelligence & Machine Learning', 90.0, 'CERT-AI001-2026-001'),
('user@example.com', 'CS001', 'Cybersecurity Fundamentals', 85.0, 'CERT-CS001-2026-001'),
('student1@example.com', 'AI001', 'Artificial Intelligence & Machine Learning', 80.0, 'CERT-AI001-2026-002');

-- Insert sample AI chat conversations
INSERT INTO ai_chat (user_email, courseid, user_message, ai_response) VALUES
('user@example.com', 'AI001', 'What is the difference between supervised and unsupervised learning?', 'Supervised learning uses labeled data where the algorithm learns from input-output pairs. Unsupervised learning works with unlabeled data and finds patterns. For example, supervised learning is like learning with a teacher, while unsupervised is self-discovery.'),
('user@example.com', 'AI001', 'How do neural networks work?', 'Neural networks are inspired by biological neurons. They consist of layers of interconnected nodes. Each connection has a weight, and during training, these weights are adjusted using backpropagation to minimize the loss function.'),
('student1@example.com', 'CS001', 'What are the main principles of cybersecurity?', 'The CIA triad is fundamental: Confidentiality (data kept private), Integrity (data accuracy), and Availability (access when needed). Always use strong passwords, keep software updated, and use multi-factor authentication.');
