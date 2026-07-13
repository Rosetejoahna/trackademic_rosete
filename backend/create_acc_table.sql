-- ============================================================
-- Run this to create the acc table for Sign In / Sign Up only
-- ============================================================

-- Use your existing database
USE trackademic_db;

-- Create the acc table (for login/registration only)
CREATE TABLE IF NOT EXISTS acc (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  role ENUM('student', 'teacher', 'admin') NOT NULL DEFAULT 'student',
  student_id VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_acc_email (email),
  INDEX idx_acc_role (role),
  INDEX idx_acc_student_id (student_id)
);