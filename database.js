const Database = require('better-sqlite3');

const db = new Database('studyswap.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        start TEXT NOT NULL,
        capacity INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sessionId TEXT NOT NULL,
        alias TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'confirmed',
        FOREIGN KEY (sessionId) REFERENCES sessions(id),
        UNIQUE (sessionId, alias)
    );
`);

module.exports = db;