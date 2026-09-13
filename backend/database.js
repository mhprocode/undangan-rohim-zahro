const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'undangan.db');

let db;

function getDatabase() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initializeDatabase();
  }
  return db;
}

function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS wishes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      attendance TEXT DEFAULT 'hadir' CHECK(attendance IN ('hadir', 'tidak_hadir', 'masih_ragu')),
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT (datetime('now', '+7 hours')),
      likes INTEGER DEFAULT 0
    );
  `);

  // Migration: Add likes column if not present in existing databases
  try {
    const columns = db.pragma('table_info(wishes)');
    const hasLikes = columns.some(col => col.name === 'likes');
    if (!hasLikes) {
      db.exec('ALTER TABLE wishes ADD COLUMN likes INTEGER DEFAULT 0;');
      console.log('✅ Added "likes" column to wishes table');
    }
  } catch (err) {
    console.warn('Migration check warning:', err);
  }

  console.log('✅ Database initialized successfully with WIB timezone and likes support');
}

function closeDatabase() {
  if (db) {
    db.close();
    db = null;
  }
}

module.exports = { getDatabase, closeDatabase };
