-- Create Assessment/Test tables
CREATE TABLE IF NOT EXISTS test (
  test_id INT PRIMARY KEY AUTO_INCREMENT,
  courseid VARCHAR(255),
  test_name VARCHAR(255),
  test_description VARCHAR(500),
  total_questions INT,
  passing_percentage FLOAT,
  test_type VARCHAR(50),
  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS test_questions (
  question_id INT PRIMARY KEY AUTO_INCREMENT,
  test_id INT,
  question_text VARCHAR(500),
  question_type VARCHAR(50),
  option_a VARCHAR(255),
  option_b VARCHAR(255),
  option_c VARCHAR(255),
  option_d VARCHAR(255),
  correct_answer VARCHAR(10),
  marks INT,
  FOREIGN KEY(test_id) REFERENCES test(test_id)
);

CREATE TABLE IF NOT EXISTS student_marks (
  mark_id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255),
  test_id INT,
  courseid VARCHAR(255),
  marks_obtained FLOAT,
  total_marks INT,
  percentage FLOAT,
  status VARCHAR(50),
  attempt_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(test_id) REFERENCES test(test_id)
);

CREATE TABLE IF NOT EXISTS ai_chat (
  chat_id INT PRIMARY KEY AUTO_INCREMENT,
  user_email VARCHAR(255),
  courseid VARCHAR(255),
  user_message TEXT,
  ai_response TEXT,
  message_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS mock_tests (
  mock_id INT PRIMARY KEY AUTO_INCREMENT,
  courseid VARCHAR(255),
  mock_name VARCHAR(255),
  mock_description VARCHAR(500),
  difficulty_level VARCHAR(50),
  duration_minutes INT,
  total_questions INT,
  created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS learning_path (
  path_id INT PRIMARY KEY AUTO_INCREMENT,
  courseid VARCHAR(255),
  chapter_sequence INT,
  chapter_name VARCHAR(255),
  video_url VARCHAR(500),
  duration_minutes INT,
  is_completed BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS certificates (
  cert_id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255),
  courseid VARCHAR(255),
  course_name VARCHAR(255),
  completion_date TIMESTAMP,
  marks_percentage FLOAT,
  certificate_code VARCHAR(50)
);
