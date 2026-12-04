const db = require('./database');

const sessions = [
    {
        id: 'S1',
        title: 'Algebra',
        start: 'Monday 16:00',
        capacity: 3
    },
    {
        id: 'S2',
        title: 'Resume Review',
        start: 'Tuesday 17:00',
        capacity: 2
    },
    {
        id: 'S3',
        title: 'Python',
        start: 'Wednesday 16:00',
        capacity: 4
    }
];

const insertSession = db.prepare(`
    INSERT OR IGNORE INTO sessions (id, title, start, capacity)
    VALUES (@id, @title, @start, @capacity)
`);

const seedSessions = db.transaction(() => {
    for (const session of sessions) {
        insertSession.run(session);
    }
});

seedSessions();

console.log('Study sessions added successfully!');

db.close();