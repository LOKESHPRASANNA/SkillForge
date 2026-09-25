-- Sample Users
INSERT INTO user (email, username, userid, mobile, gender, profession, address, password) VALUES
('user@gmail.com', 'Lokesh Prasanna', 'USR001', '9876543210', 'Male', 'Software Developer', 'Bangalore, India', 'userpassword'),
('student1@example.com', 'Rahul Sharma', 'USR002', '9876543211', 'Male', 'Student', 'Chennai, India', 'student123');

-- Sample Professors (status must be 'accept' for approved professors)
INSERT INTO professor (email, professorname, professorid, degreecompleted, institutionname, department, experience, mobile, gender, password, status) VALUES
('professor@gmail.com', 'Dr. Rajesh Kumar', 'PROF001', 'Ph.D in AI & ML', 'IIT Delhi', 'Computer Science', '12 years', '9876543212', 'Male', 'professorpassword', 'accept'),
('prof.anil@example.com', 'Prof. Anil Singh', 'PROF002', 'Ph.D in Cybersecurity', 'BITS Pilani', 'Cybersecurity', '10 years', '9876543213', 'Male', 'professor123', 'accept'),
('pending.prof@example.com', 'Dr. Priya Sharma', 'PROF003', 'Ph.D in Cloud Computing', 'NPTEL', 'Computer Science', '8 years', '9876543214', 'Female', 'profpass', 'false');

-- Sample Courses
INSERT INTO course (id, courseid, coursename, coursetype, description, instructorname, instructorinstitution, skilllevel, websiteurl, youtubeurl, language, enrolledcount) VALUES
(1, 'AI001', 'Artificial Intelligence & Machine Learning', 'Youtube', 'Comprehensive course on AI and ML covering neural networks, deep learning, NLP, and computer vision with hands-on projects.', 'Dr. Rajesh Kumar', 'IIT Delhi', 'Intermediate', 'https://www.ai-learning.com', 'https://www.youtube.com/watch?v=JMUxmLyrhSk', 'English', '5'),
(2, 'CS001', 'Cybersecurity Fundamentals', 'Youtube', 'Master cybersecurity concepts including cryptography, network security, threat analysis, and ethical hacking practices.', 'Prof. Anil Singh', 'BITS Pilani', 'Intermediate', 'https://www.cybersecurity-training.com', 'https://www.youtube.com/watch?v=inWWhr5tnEA', 'English', '3'),
(3, 'CC001', 'Cloud Computing with AWS & Azure', 'Youtube', 'Learn cloud architecture, deployment, scaling, and management on AWS and Microsoft Azure platforms.', 'Dr. Priya Sharma', 'NPTEL', 'Intermediate', 'https://www.cloud-computing-academy.com', 'https://www.youtube.com/watch?v=2LaAJq1lB1Q', 'English', '2'),
(4, 'BD001', 'Big Data & Data Science', 'Website', 'Explore big data technologies like Hadoop, Spark, and modern data analytics for business intelligence.', 'Prof. Vikram Patel', 'IISC Bangalore', 'Advanced', 'https://www.bigdata-science.com', 'https://www.youtube.com/watch?v=bAyrObl7TYE', 'English', '1'),
(5, 'BC001', 'Blockchain & Cryptocurrency', 'Website', 'Understand blockchain architecture, smart contracts, cryptocurrency, and decentralized applications.', 'Dr. Rohit Verma', 'IIT Bombay', 'Advanced', 'https://www.blockchain-academy.com', 'https://www.youtube.com/watch?v=SSo_EIwHSd4', 'English', '1'),
(6, 'IOT001', 'Internet of Things (IoT)', 'Website', 'Design and deploy IoT solutions using Arduino, Raspberry Pi, sensors, and cloud connectivity.', 'Prof. Sanjay Desai', 'VIT University', 'Intermediate', 'https://www.iot-masters.com', 'https://www.youtube.com/watch?v=UrwbeOIlc68', 'English', '0'),
(7, 'WD001', 'Full-Stack Web Development', 'Youtube', 'Build modern web applications using frontend frameworks and backend technologies.', 'Dr. Neha Gupta', 'IIIT Hyderabad', 'Beginner', 'https://www.web-dev-bootcamp.com', 'https://www.youtube.com/watch?v=nu_pCVPKzTk', 'English', '4'),
(8, 'DEV001', 'DevOps & CI/CD Pipeline', 'Youtube', 'Master containerization, orchestration, automation, and deployment strategies using Docker and Kubernetes.', 'Prof. Arun Kumar', 'RedHat Academy', 'Advanced', 'https://www.devops-mastery.com', 'https://www.youtube.com/watch?v=Xrgk023l4lI', 'English', '2'),
(9, 'QA001', 'Software Testing & QA', 'Website', 'Learn manual and automated testing, test automation frameworks, and quality assurance methodologies.', 'Dr. Anjali Rao', 'QA Institute', 'Intermediate', 'https://www.qa-engineering.com', 'https://www.youtube.com/watch?v=ndXk_u_o-2Q', 'English', '1'),
(10, 'MO001', 'Mobile Application Development', 'Youtube', 'Develop iOS and Android applications using modern frameworks and best practices.', 'Prof. Kavya Singh', 'NIIT', 'Intermediate', 'https://www.mobile-dev-academy.com', 'https://www.youtube.com/watch?v=fis26HvvDII', 'English', '1');

-- Chapters for AI Course
INSERT INTO chapter (id, coursename, chapter1name, chapter1id, chapter2name, chapter2id, chapter3name, chapter3id, chapter4name, chapter4id, chapter5name, chapter5id, chapter6name, chapter6id, chapter7name, chapter7id, chapter8name, chapter8id) VALUES
(1, 'Artificial Intelligence & Machine Learning',
 'Introduction to Artificial Intelligence', 'JMUxmLyrhSk',
 'Machine Learning Algorithms & Models', 'ukzFI9rgwfU',
 'Deep Learning and Neural Networks', 'aircAruvnKk',
 'Natural Language Processing (NLP)', 'fNxaBST897s',
 'Computer Vision & CNNs', 'IA3WxTTPXqQ',
 'Reinforcement Learning Basics', '2pWv7GOvuf0',
 'AI Ethics, Governance & Safety', '3sXv8lT_2_w',
 'Final AI Capstone Project', 'WfrjG-9vWlg');

-- Chapters for Cybersecurity Course
INSERT INTO chapter (id, coursename, chapter1name, chapter1id, chapter2name, chapter2id, chapter3name, chapter3id, chapter4name, chapter4id, chapter5name, chapter5id, chapter6name, chapter6id, chapter7name, chapter7id, chapter8name, chapter8id) VALUES
(2, 'Cybersecurity Fundamentals',
 'Cybersecurity Foundations', 'inWWhr5tnEA',
 'Network Security & Firewalls', '3QhU9jd03a0',
 'Cryptography & Encryption', 'jhXCTbFnK8o',
 'Ethical Hacking & Penetration Testing', '3Kq1MIfTWCE',
 'Web Application Security', '2_lswM1S264',
 'Malware Analysis & Incident Response', 'jZz9n_kLd7Y',
 'Cloud Security Best Practices', '4sZzX8_w9pA',
 'Cyber Defense & Security Operations', '8N4w8t8X2mA');

-- Chapters for Full-Stack Web Development Course
INSERT INTO chapter (id, coursename, chapter1name, chapter1id, chapter2name, chapter2id, chapter3name, chapter3id, chapter4name, chapter4id, chapter5name, chapter5id, chapter6name, chapter6id, chapter7name, chapter7id, chapter8name, chapter8id) VALUES
(3, 'Full-Stack Web Development',
 'HTML5 & Modern CSS3 Foundations', 'nu_pCVPKzTk',
 'JavaScript Modern ES6+ Deep Dive', 'W6NZfCO5SIk',
 'Responsive Design & Bootstrap 5', 'Jyvffr3aCp0',
 'Angular Framework Core Concepts', 'k5E2AVpwsko',
 'Node.js & Express RESTful APIs', 'Oe421EPjeBE',
 'Databases: Relational & NoSQL', 'HXV3zeQKqGY',
 'Authentication & Web Security', 'mbsmsi7l3r4',
 'Building & Deploying Full Stack App', '7CqJlxBYj-M');

-- Tests
INSERT INTO test (id, course_id, title, description) VALUES
(1, 'AI001', 'AI & Machine Learning Assessment', 'Comprehensive assessment on machine learning algorithms and neural networks'),
(2, 'CS001', 'Cybersecurity Fundamentals Assessment', 'Assessment on core cryptography, ethical hacking, and network defenses');

-- Test Questions for Test 1 (AI001)
INSERT INTO test_question (id, test_id, question_text, optiona, optionb, optionc, optiond, correct_option) VALUES
(1, 1, 'What is Machine Learning?', 'A type of AI allowing algorithms to learn from data', 'A specific programming language syntax', 'A hardware storage system', 'A network communication protocol', 'A'),
(2, 1, 'Which algorithm is commonly used for classification tasks?', 'Linear Regression', 'Decision Trees', 'K-Means Clustering', 'DBSCAN', 'B'),
(3, 1, 'What is overfitting in Machine Learning?', 'Model performs well on training data but poorly on test data', 'Model performs equally well on both', 'Model is too simplistic to capture trends', 'Model has zero parameters', 'A'),
(4, 1, 'What does ANN stand for in Deep Learning?', 'Artificial Neural Network', 'Applied Numeric Network', 'Advanced Nodal Network', 'Automated Numerical Network', 'A'),
(5, 1, 'Which of the following is a supervised learning algorithm?', 'K-Means', 'Support Vector Machine (SVM)', 'Principal Component Analysis (PCA)', 'Isolation Forest', 'B');

-- Test Questions for Test 2 (CS001)
INSERT INTO test_question (id, test_id, question_text, optiona, optionb, optionc, optiond, correct_option) VALUES
(6, 2, 'What is cryptographic encryption?', 'Transforming plain data into ciphertext using algorithms', 'File compression to save disk space', 'Securely deleting sensitive database records', 'Creating system backups', 'A'),
(7, 2, 'Which characteristic makes a password strong?', 'At least 6 simple letters', 'Combination of uppercase, lowercase, numbers, and symbols', 'Dictionary words in sequence', 'Only numbers', 'B'),
(8, 2, 'What is the primary function of a network firewall?', 'Physical hardware barrier', 'Filter and monitor incoming and outgoing network traffic', 'Run automatic disk defragmentation', 'Distribute server power evenly', 'B'),
(9, 2, 'What security assurance does SSL/TLS provide?', 'Faster file download speeds', 'End-to-end encrypted and authenticated communication', 'Automatic local virus removal', 'Infinite database bandwidth', 'B');

-- Learning Paths
INSERT INTO learning_path (id, courseid, chapter_name, sequence_order) VALUES
(1, 'AI001', 'Introduction to Artificial Intelligence', 1),
(2, 'AI001', 'Machine Learning Algorithms & Models', 2),
(3, 'AI001', 'Deep Learning and Neural Networks', 3),
(4, 'AI001', 'Natural Language Processing (NLP)', 4),
(5, 'AI001', 'Computer Vision & CNNs', 5),
(6, 'CS001', 'Cybersecurity Foundations', 1),
(7, 'CS001', 'Network Security & Firewalls', 2),
(8, 'CS001', 'Cryptography & Encryption', 3),
(9, 'CS001', 'Ethical Hacking & Penetration Testing', 4);

-- Student Marks
INSERT INTO student_marks (id, email, courseid, test_id, percentage, status, submitted_date) VALUES
(1, 'user@gmail.com', 'AI001', 1, 92.0, 'Passed', '2026-03-15 10:30:00'),
(2, 'user@gmail.com', 'CS001', 2, 88.0, 'Passed', '2026-03-20 14:15:00'),
(3, 'student1@example.com', 'AI001', 1, 78.0, 'Passed', '2026-03-22 09:00:00');

-- Certificates
INSERT INTO certificate (id, email, courseid, course_name, marks_percentage, certificate_code, issued_date) VALUES
(1, 'user@gmail.com', 'AI001', 'Artificial Intelligence & Machine Learning', 92.0, 'CERT-AI001-2026-001', '2026-03-15 11:00:00'),
(2, 'user@gmail.com', 'CS001', 'Cybersecurity Fundamentals', 88.0, 'CERT-CS001-2026-002', '2026-03-20 15:00:00');

-- Sample Enrollments
INSERT INTO enrollment (id, courseid, coursename, enrolleddate, enrolleduserid, enrolledusername, enrolledusertype, instructorinstitution, instructorname, coursetype, skilllevel, language, websiteurl, youtubeurl, description) VALUES
(1, 'AI001', 'Artificial Intelligence & Machine Learning', '2026-03-01', 'USR001', 'Lokesh Prasanna', 'user', 'IIT Delhi', 'Dr. Rajesh Kumar', 'Youtube', 'Intermediate', 'English', 'https://www.ai-learning.com', 'https://www.youtube.com/watch?v=JMUxmLyrhSk', 'Comprehensive course on AI and ML covering neural networks, deep learning, NLP, and computer vision with hands-on projects.'),
(2, 'CS001', 'Cybersecurity Fundamentals', '2026-03-05', 'USR001', 'Lokesh Prasanna', 'user', 'BITS Pilani', 'Prof. Anil Singh', 'Youtube', 'Intermediate', 'English', 'https://www.cybersecurity-training.com', 'https://www.youtube.com/watch?v=inWWhr5tnEA', 'Master cybersecurity concepts including cryptography, network security, threat analysis, and ethical hacking practices.');

-- Sample Wishlist
INSERT INTO wishlist (id, courseid, coursename, likeduser, likedusertype, instructorinstitution, instructorname, coursetype, skilllevel, language, websiteurl, youtubeurl, description) VALUES
(1, 'WD001', 'Full-Stack Web Development', 'user@gmail.com', 'user', 'IIIT Hyderabad', 'Dr. Neha Gupta', 'Youtube', 'Beginner', 'English', 'https://www.web-dev-bootcamp.com', 'https://www.youtube.com/watch?v=nu_pCVPKzTk', 'Build modern web applications using frontend frameworks and backend technologies.');
