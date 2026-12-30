const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const schemaPath = path.join(__dirname, 'schema.sql');
const seedPath = path.join(__dirname, 'seed.sql');
const repoDbPath = path.join(__dirname, 'student_performance.db');

let dbPath = repoDbPath;

if (process.env.VERCEL) {
  dbPath = path.join('/tmp', 'student_performance.db');
  if (!fs.existsSync(dbPath) && fs.existsSync(repoDbPath)) {
    fs.copyFileSync(repoDbPath, dbPath);
  }
}

console.log('Database Path:', dbPath);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database Error:', err.message);
  } else {
    console.log('Connected to SQLite Database');
  }
});

if (process.env.VERCEL) {
  db.serialize(() => {
    if (fs.existsSync(schemaPath)) {
      db.exec(fs.readFileSync(schemaPath, 'utf8'), (err) => {
        if (err) console.error('Schema init error:', err.message);
      });
    }
    if (fs.existsSync(seedPath)) {
      db.exec(fs.readFileSync(seedPath, 'utf8'), (err) => {
        if (err) console.error('Seed init error:', err.message);
      });
    }
  });
}

module.exports = db;