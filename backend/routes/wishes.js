const express = require('express');
const router = express.Router();
const { getDatabase } = require('../database');

// Helper to get current formatted time in WIB (Asia/Jakarta, UTC+7)
function getWIBTimeString() {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  return formatter.format(now).replace('T', ' ');
}

// GET /api/wishes - Get all wishes with pagination
router.get('/', (req, res) => {
  try {
    const db = getDatabase();
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const perPage = Math.min(50, Math.max(1, parseInt(req.query.per_page) || 20));
    const offset = (page - 1) * perPage;

    const total = db.prepare('SELECT COUNT(*) as count FROM wishes').get().count;
    const data = db.prepare(
      'SELECT id, name, attendance, message, created_at, COALESCE(likes, 0) as likes FROM wishes ORDER BY created_at DESC LIMIT ? OFFSET ?'
    ).all(perPage, offset);

    res.json({
      data,
      total,
      page,
      per_page: perPage,
      total_pages: Math.ceil(total / perPage)
    });
  } catch (error) {
    console.error('Error fetching wishes:', error);
    res.status(500).json({ error: 'Gagal mengambil data ucapan' });
  }
});

// GET /api/wishes/count - Get wish counts and attendance breakdown
router.get('/count', (req, res) => {
  try {
    const db = getDatabase();
    const total = db.prepare('SELECT COUNT(*) as count FROM wishes').get().count;
    const breakdown = db.prepare(
      `SELECT attendance, COUNT(*) as count FROM wishes GROUP BY attendance`
    ).all();

    const attendanceCounts = {
      hadir: 0,
      tidak_hadir: 0,
      masih_ragu: 0
    };
    breakdown.forEach(row => {
      attendanceCounts[row.attendance] = row.count;
    });

    res.json({
      total,
      attendance: attendanceCounts
    });
  } catch (error) {
    console.error('Error fetching counts:', error);
    res.status(500).json({ error: 'Gagal mengambil data' });
  }
});

// POST /api/wishes - Create a new wish with explicit WIB time
router.post('/', (req, res) => {
  try {
    const { name, attendance, message } = req.body;

    // Validation
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Nama harus diisi' });
    }
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Pesan ucapan harus diisi' });
    }

    const validAttendance = ['hadir', 'tidak_hadir', 'masih_ragu'];
    const attendanceValue = validAttendance.includes(attendance) ? attendance : 'hadir';
    const createdAtWIB = getWIBTimeString();

    const db = getDatabase();
    const stmt = db.prepare(
      'INSERT INTO wishes (name, attendance, message, created_at, likes) VALUES (?, ?, ?, ?, 0)'
    );
    const result = stmt.run(name.trim(), attendanceValue, message.trim(), createdAtWIB);

    const newWish = db.prepare('SELECT id, name, attendance, message, created_at, COALESCE(likes, 0) as likes FROM wishes WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json({
      message: 'Ucapan berhasil dikirim!',
      data: newWish
    });
  } catch (error) {
    console.error('Error creating wish:', error);
    res.status(500).json({ error: 'Gagal mengirim ucapan' });
  }
});

// POST /api/wishes/:id/like - Like/Love a wish
router.post('/:id/like', (req, res) => {
  try {
    const wishId = parseInt(req.params.id, 10);
    if (isNaN(wishId)) {
      return res.status(400).json({ error: 'ID ucapan tidak valid' });
    }

    const db = getDatabase();
    const stmt = db.prepare('UPDATE wishes SET likes = COALESCE(likes, 0) + 1 WHERE id = ?');
    const result = stmt.run(wishId);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Ucapan tidak ditemukan' });
    }

    const updated = db.prepare('SELECT id, COALESCE(likes, 0) as likes FROM wishes WHERE id = ?').get(wishId);
    res.json({
      message: 'Berhasil menyukai ucapan!',
      id: updated.id,
      likes: updated.likes
    });
  } catch (error) {
    console.error('Error liking wish:', error);
    res.status(500).json({ error: 'Gagal menyukai ucapan' });
  }
});

// POST /api/wishes/admin/verify - Verify admin password
router.post('/admin/verify', (req, res) => {
  const { password } = req.body;
  if (password === 'rohimzahro') {
    return res.json({ success: true, message: 'Password admin valid' });
  }
  return res.status(401).json({ success: false, error: 'Password admin salah' });
});

// DELETE /api/wishes/:id - Delete a wish (Protected with admin password)
router.delete('/:id', (req, res) => {
  try {
    const adminKey = req.headers['x-admin-key'] || req.headers['authorization']?.replace(/^Bearer\s+/i, '');
    if (adminKey !== 'rohimzahro') {
      return res.status(401).json({ error: 'Akses ditolak: Password admin tidak valid' });
    }

    const wishId = parseInt(req.params.id, 10);
    if (isNaN(wishId)) {
      return res.status(400).json({ error: 'ID ucapan tidak valid' });
    }

    const db = getDatabase();
    const stmt = db.prepare('DELETE FROM wishes WHERE id = ?');
    const result = stmt.run(wishId);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Ucapan tidak ditemukan' });
    }

    res.json({
      message: 'Ucapan berhasil dihapus!',
      id: wishId
    });
  } catch (error) {
    console.error('Error deleting wish:', error);
    res.status(500).json({ error: 'Gagal menghapus ucapan' });
  }
});

module.exports = router;

