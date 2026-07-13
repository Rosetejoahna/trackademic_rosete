const express = require('express');
const { query, getOne } = require('../config/db');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// ─── GET /api/classes ────────────────────────────────────────
// Get all classes (filtered by role)
router.get('/', authenticateToken, async (req, res) => {
  try {
    let classes;

    if (req.user.role === 'teacher') {
      // Teachers see their own classes
      classes = await query(
        `SELECT c.*, u.first_name AS teacher_first_name, u.last_name AS teacher_last_name,
                (SELECT COUNT(*) FROM enrollments e WHERE e.class_id = c.id) AS student_count
         FROM classes c
         JOIN users u ON c.teacher_id = u.id
         WHERE c.teacher_id = ?
         ORDER BY c.created_at DESC`,
        [req.user.id]
      );
    } else if (req.user.role === 'student') {
      // Students see classes they are enrolled in
      classes = await query(
        `SELECT c.*, u.first_name AS teacher_first_name, u.last_name AS teacher_last_name
         FROM classes c
         JOIN enrollments e ON c.id = e.class_id
         JOIN users u ON c.teacher_id = u.id
         WHERE e.student_id = ?
         ORDER BY c.created_at DESC`,
        [req.user.id]
      );
    } else {
      // Admin sees all classes
      classes = await query(
        `SELECT c.*, u.first_name AS teacher_first_name, u.last_name AS teacher_last_name,
                (SELECT COUNT(*) FROM enrollments e WHERE e.class_id = c.id) AS student_count
         FROM classes c
         JOIN users u ON c.teacher_id = u.id
         ORDER BY c.created_at DESC`
      );
    }

    res.json({ classes });
  } catch (error) {
    console.error('Get classes error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to fetch classes' });
  }
});

// ─── POST /api/classes ───────────────────────────────────────
// Create a new class (teachers only)
router.post('/', authenticateToken, requireRole('teacher', 'admin'), async (req, res) => {
  try {
    const { classCode, className, description, section, academicYear, semester, schedule, room } = req.body;

    if (!classCode || !className) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Class code and class name are required'
      });
    }

    // Check if class code already exists
    const existing = await getOne('SELECT id FROM classes WHERE class_code = ?', [classCode]);
    if (existing) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'A class with this code already exists'
      });
    }

    const result = await query(
      `INSERT INTO classes (class_code, class_name, description, teacher_id, section, academic_year, semester, schedule, room)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [classCode, className, description || null, req.user.id, section || null, academicYear || null, semester || null, schedule || null, room || null]
    );

    const newClass = await getOne('SELECT * FROM classes WHERE id = ?', [result.insertId]);

    res.status(201).json({
      message: 'Class created successfully',
      class: newClass
    });
  } catch (error) {
    console.error('Create class error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to create class' });
  }
});

// ─── GET /api/classes/:id ────────────────────────────────────
// Get a single class by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const classData = await getOne(
      `SELECT c.*, u.first_name AS teacher_first_name, u.last_name AS teacher_last_name
       FROM classes c
       JOIN users u ON c.teacher_id = u.id
       WHERE c.id = ?`,
      [req.params.id]
    );

    if (!classData) {
      return res.status(404).json({ error: 'Not Found', message: 'Class not found' });
    }

    res.json({ class: classData });
  } catch (error) {
    console.error('Get class error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to fetch class' });
  }
});

// ─── POST /api/classes/:id/enroll ───────────────────────────
// Enroll a student in a class
router.post('/:id/enroll', authenticateToken, requireRole('student', 'admin'), async (req, res) => {
  try {
    const classId = req.params.id;
    const studentId = req.body.studentId || req.user.id;

    // Check if class exists
    const classData = await getOne('SELECT id FROM classes WHERE id = ?', [classId]);
    if (!classData) {
      return res.status(404).json({ error: 'Not Found', message: 'Class not found' });
    }

    // Check if already enrolled
    const existingEnrollment = await getOne(
      'SELECT id FROM enrollments WHERE student_id = ? AND class_id = ?',
      [studentId, classId]
    );

    if (existingEnrollment) {
      return res.status(409).json({
        error: 'Conflict',
        message: 'Student is already enrolled in this class'
      });
    }

    await query(
      'INSERT INTO enrollments (student_id, class_id) VALUES (?, ?)',
      [studentId, classId]
    );

    res.status(201).json({ message: 'Enrolled successfully' });
  } catch (error) {
    console.error('Enroll error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to enroll' });
  }
});

// ─── GET /api/classes/:id/students ──────────────────────────
// Get all students enrolled in a class
router.get('/:id/students', authenticateToken, async (req, res) => {
  try {
    const students = await query(
      `SELECT u.id, u.email, u.first_name, u.last_name, u.student_id, e.enrolled_at
       FROM users u
       JOIN enrollments e ON u.id = e.student_id
       WHERE e.class_id = ?
       ORDER BY u.last_name, u.first_name`,
      [req.params.id]
    );

    res.json({ students });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to fetch students' });
  }
});

module.exports = router;