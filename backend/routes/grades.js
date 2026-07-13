const express = require('express');
const { query, getOne } = require('../config/db');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// ─── GET /api/grades/:classId ────────────────────────────────
// Get all grades for a class
router.get('/:classId', authenticateToken, async (req, res) => {
  try {
    const { classId } = req.params;
    const { studentId } = req.query;

    let sql, params;

    if (studentId) {
      // Get grades for a specific student in the class
      sql = `
        SELECT g.*, u.first_name, u.last_name, u.student_id
        FROM grades g
        JOIN users u ON g.student_id = u.id
        WHERE g.class_id = ? AND g.student_id = ?
        ORDER BY g.grade_type, g.graded_at DESC
      `;
      params = [classId, studentId];
    } else {
      // Get all grades for the class
      sql = `
        SELECT g.*, u.first_name, u.last_name, u.student_id
        FROM grades g
        JOIN users u ON g.student_id = u.id
        WHERE g.class_id = ?
        ORDER BY g.student_id, g.grade_type, g.graded_at DESC
      `;
      params = [classId];
    }

    const grades = await query(sql, params);
    res.json({ grades });
  } catch (error) {
    console.error('Get grades error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to fetch grades' });
  }
});

// ─── POST /api/grades/:classId ───────────────────────────────
// Add a grade for a student (teacher only)
router.post('/:classId', authenticateToken, requireRole('teacher', 'admin'), async (req, res) => {
  try {
    const { classId } = req.params;
    const { studentId, gradeType, gradeName, score, maxScore } = req.body;

    if (!studentId || !gradeType || !gradeName || score === undefined) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Student ID, grade type, grade name, and score are required'
      });
    }

    const validTypes = ['quiz', 'exam', 'assignment', 'project', 'final'];
    if (!validTypes.includes(gradeType)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: `Grade type must be one of: ${validTypes.join(', ')}`
      });
    }

    const result = await query(
      `INSERT INTO grades (student_id, class_id, grade_type, grade_name, score, max_score, graded_by)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [studentId, classId, gradeType, gradeName, score, maxScore || 100, req.user.id]
    );

    const newGrade = await getOne('SELECT * FROM grades WHERE id = ?', [result.insertId]);

    res.status(201).json({
      message: 'Grade added successfully',
      grade: newGrade
    });
  } catch (error) {
    console.error('Add grade error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to add grade' });
  }
});

// ─── GET /api/grades/summary/:studentId/:classId ─────────────
// Get grade summary for a student in a class
router.get('/summary/:studentId/:classId', authenticateToken, async (req, res) => {
  try {
    const { studentId, classId } = req.params;

    const grades = await query(
      `SELECT grade_type, grade_name, score, max_score, percentage, graded_at
       FROM grades
       WHERE student_id = ? AND class_id = ?
       ORDER BY grade_type, graded_at DESC`,
      [studentId, classId]
    );

    // Calculate summary by grade type
    const summary = {
      totalGrades: grades.length,
      byType: {},
      overallAverage: 0
    };

    if (grades.length > 0) {
      let totalPercentage = 0;

      for (const grade of grades) {
        if (!summary.byType[grade.grade_type]) {
          summary.byType[grade.grade_type] = {
            count: 0,
            totalPercentage: 0,
            average: 0,
            grades: []
          };
        }

        summary.byType[grade.grade_type].count++;
        summary.byType[grade.grade_type].totalPercentage += parseFloat(grade.percentage);
        summary.byType[grade.grade_type].grades.push(grade);
        totalPercentage += parseFloat(grade.percentage);
      }

      // Calculate averages
      for (const type of Object.keys(summary.byType)) {
        summary.byType[type].average = Math.round(
          (summary.byType[type].totalPercentage / summary.byType[type].count) * 100
        ) / 100;
      }

      summary.overallAverage = Math.round((totalPercentage / grades.length) * 100) / 100;
    }

    res.json({ summary });
  } catch (error) {
    console.error('Get grade summary error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to fetch grade summary' });
  }
});

module.exports = router;