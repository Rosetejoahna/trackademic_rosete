const express = require('express');
const { query, getOne } = require('../config/db');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// ─── GET /api/attendance/:classId ────────────────────────────
// Get attendance records for a class (optionally filtered by date)
router.get('/:classId', authenticateToken, async (req, res) => {
  try {
    const { classId } = req.params;
    const { date } = req.query;

    let sql, params;

    if (date) {
      sql = `
        SELECT a.*, u.first_name, u.last_name, u.student_id
        FROM attendance a
        JOIN users u ON a.student_id = u.id
        WHERE a.class_id = ? AND a.date = ?
        ORDER BY u.last_name, u.first_name
      `;
      params = [classId, date];
    } else {
      // Get latest attendance records, grouped by date
      sql = `
        SELECT a.*, u.first_name, u.last_name, u.student_id
        FROM attendance a
        JOIN users u ON a.student_id = u.id
        WHERE a.class_id = ?
        ORDER BY a.date DESC, u.last_name, u.first_name
      `;
      params = [classId];
    }

    const records = await query(sql, params);
    res.json({ attendance: records });
  } catch (error) {
    console.error('Get attendance error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to fetch attendance records' });
  }
});

// ─── POST /api/attendance/:classId ───────────────────────────
// Mark attendance for students (teacher only)
router.post('/:classId', authenticateToken, requireRole('teacher', 'admin'), async (req, res) => {
  try {
    const { classId } = req.params;
    const { records } = req.body; // Array of { studentId, status, date, timeIn, timeOut, remarks }

    if (!records || !Array.isArray(records) || records.length === 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Attendance records array is required'
      });
    }

    let markedCount = 0;

    for (const record of records) {
      const { studentId, status, date, timeIn, timeOut, remarks } = record;

      if (!studentId || !status || !date) {
        continue; // Skip invalid records
      }

      // Check if attendance record already exists for this student/class/date
      const existing = await getOne(
        'SELECT id FROM attendance WHERE student_id = ? AND class_id = ? AND date = ?',
        [studentId, classId, date]
      );

      if (existing) {
        // Update existing record
        await query(
          'UPDATE attendance SET status = ?, time_in = ?, time_out = ?, remarks = ?, marked_by = ? WHERE id = ?',
          [status, timeIn || null, timeOut || null, remarks || null, req.user.id, existing.id]
        );
      } else {
        // Insert new record
        await query(
          `INSERT INTO attendance (student_id, class_id, date, status, time_in, time_out, remarks, marked_by)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [studentId, classId, date, status, timeIn || null, timeOut || null, remarks || null, req.user.id]
        );
      }

      markedCount++;
    }

    res.json({
      message: `Attendance marked for ${markedCount} student(s)`,
      count: markedCount
    });
  } catch (error) {
    console.error('Mark attendance error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to mark attendance' });
  }
});

// ─── GET /api/attendance/summary/:studentId/:classId ─────────
// Get attendance summary for a student in a class
router.get('/summary/:studentId/:classId', authenticateToken, async (req, res) => {
  try {
    const { studentId, classId } = req.params;

    const summary = await getOne(
      `SELECT
         COUNT(*) AS total_classes,
         SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) AS present_count,
         SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) AS absent_count,
         SUM(CASE WHEN status = 'late' THEN 1 ELSE 0 END) AS late_count,
         SUM(CASE WHEN status = 'excused' THEN 1 ELSE 0 END) AS excused_count,
         ROUND((SUM(CASE WHEN status IN ('present', 'late') THEN 1 ELSE 0 END) / COUNT(*)) * 100, 2) AS attendance_percentage
       FROM attendance
       WHERE student_id = ? AND class_id = ?`,
      [studentId, classId]
    );

    res.json({ summary });
  } catch (error) {
    console.error('Get attendance summary error:', error);
    res.status(500).json({ error: 'Server Error', message: 'Failed to fetch attendance summary' });
  }
});

module.exports = router;