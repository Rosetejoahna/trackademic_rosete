-- ============================================================
-- Trackademic Seed Data
-- Run this AFTER schema.sql to populate tables with sample data
-- ============================================================
USE trackademic_db;

-- ============================================================
-- Users (only Joahna Mari Rosete)
-- Password: 23-72774
-- ============================================================
INSERT INTO users (email, password_hash, first_name, last_name, role, student_id) VALUES
('23-72774@g.batstate-u.edu.ph', '$2a$10$8K1p/a0dL1LXMIgoEDFrwOfMQkf9RnF6sP3I7GpFwLq.v7qK0pXwS', 'Joahna Mari', 'Rosete', 'student', '23-72774');

-- ============================================================
-- Classes
-- ============================================================
INSERT INTO classes (class_code, class_name, description, teacher_id, section, academic_year, semester, schedule, room) VALUES
('WEBSYS', 'WEB SYSTEMS AND TECHNOLOGIES BSIT BA-3103', 'Web Systems and Technologies - covers MVC architecture, web frameworks like CodeIgniter, and web development fundamentals.', 1, 'BSIT BA-3103', '2025-2026', 'First Semester', 'Tue 2:00-4:00 PM,Fri 4:00-7:00 PM', 'Room 201'),
('MATH202', 'Advanced Mathematics', 'Covers calculus, linear algebra, and differential equations.', 1, 'BSIT BA-3103', '2025-2026', 'First Semester', 'Tue/Thu 1:00-2:30 PM', 'Room 305'),
('APDEV', 'APPLICATION DEVELOPMENT - BSIT BA 3303 BSIT BA-3103', 'Application Development and Emerging Technologies - mobile and web app development using modern frameworks.', 1, 'BSIT BA-3103', '2025-2026', 'Summer', 'Mon 1:00-6:00 PM,Wed 1:00-6:00 PM,Sat 7:00-12:00 AM', 'Lab 102'),
('ENG101', 'English Communication', 'Enhances written and verbal communication skills for academic and professional settings.', 1, 'BSIT BA-3103', '2025-2026', 'First Semester', 'Tue/Thu 9:00-10:30 AM', 'Room 104');

-- ============================================================
-- Enrollments
-- ============================================================
INSERT INTO enrollments (student_id, class_id) VALUES
(1, 1), (1, 2), (1, 3), (1, 4);

-- ============================================================
-- Attendance (Web Systems = class_id 1, APDEV = class_id 3)
-- ============================================================
INSERT INTO attendance (student_id, class_id, date, status, time_in, time_out, marked_by) VALUES
-- Web Systems and Technologies
(1, 1, '2025-11-11', 'present', '14:00:00', '16:00:00', 1),
(1, 1, '2025-11-14', 'present', '16:00:00', '19:00:00', 1),
(1, 1, '2025-11-18', 'present', '14:00:00', '16:00:00', 1),
(1, 1, '2025-11-21', 'late', '16:15:00', '19:00:00', 1),
(1, 1, '2025-11-25', 'present', '14:00:00', '16:00:00', 1),
(1, 1, '2025-11-28', 'absent', NULL, NULL, 1),
(1, 1, '2025-12-02', 'present', '14:00:00', '16:00:00', 1),
(1, 1, '2025-12-05', 'present', '16:00:00', '19:00:00', 1),
-- Application Development
(1, 3, '2025-11-10', 'present', '13:00:00', '18:00:00', 1),
(1, 3, '2025-11-12', 'present', '13:00:00', '18:00:00', 1),
(1, 3, '2025-11-15', 'present', '07:00:00', '12:00:00', 1),
(1, 3, '2025-11-17', 'absent', NULL, NULL, 1),
(1, 3, '2025-11-19', 'present', '13:00:00', '18:00:00', 1),
(1, 3, '2025-11-22', 'present', '07:00:00', '12:00:00', 1),
(1, 3, '2025-11-24', 'late', '13:20:00', '18:00:00', 1),
(1, 3, '2025-11-26', 'present', '13:00:00', '18:00:00', 1);

-- ============================================================
-- Grades
-- ============================================================
INSERT INTO grades (student_id, class_id, grade_type, grade_name, score, max_score, graded_by) VALUES
-- Web Systems
(1, 1, 'quiz', 'Quiz 1 - MVC Framework', 85, 100, 1),
(1, 1, 'quiz', 'Quiz 2 - CodeIgniter Basics', 90, 100, 1),
(1, 1, 'exam', 'Midterm Examination', 88, 100, 1),
(1, 1, 'assignment', 'Assignment 1 - CodeIgniter Setup', 92, 100, 1),
(1, 1, 'assignment', 'Assignment 2 - MVC Routes', 88, 100, 1),
-- APDEV
(1, 3, 'quiz', 'Quiz 1 - React Native Basics', 80, 100, 1),
(1, 3, 'quiz', 'Quiz 2 - Components & Props', 85, 100, 1),
(1, 3, 'project', 'Project 1 - Mobile App UI Design', 92, 100, 1),
(1, 3, 'exam', 'Midterm Examination', 86, 100, 1),
-- Other subjects
(1, 2, 'quiz', 'Quiz 1 - Calculus Review', 82, 100, 1),
(1, 4, 'assignment', 'Essay - Research Paper', 85, 100, 1);