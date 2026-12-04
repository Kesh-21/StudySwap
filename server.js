const express = require('express');
const db = require('./database');

const app = express();

app.use(express.json());

// Home page
app.get('/', (req, res) => {
    res.send('Welcome to StudySwap!');
});

// List all study sessions
app.get('/sessions', (req, res) => {
    const sessions = db.prepare(`
        SELECT * FROM sessions
    `).all();

    res.json(sessions);
});

// Get one session by ID
app.get('/sessions/:id', (req, res) => {
    const session = db.prepare(
        'SELECT * FROM sessions WHERE id = ?'
    ).get(req.params.id);

    if (!session) {
        return res.status(404).json({
            error: 'session_not_found',
            message: 'This session does not exist.'
        });
    }

    res.json(session);
});
// Book a study session
app.post('/sessions/:id/bookings', (req, res) => {
    const sessionId = req.params.id;
    const alias = req.body.alias;

    const session = db.prepare(
        'SELECT * FROM sessions WHERE id = ?'
    ).get(sessionId);

    if (!session) {
        return res.status(404).json({
            error: 'session_not_found',
            message: 'This session does not exist.'
        });
    }

    if (!alias || typeof alias !== 'string' || !alias.trim()) {
        return res.status(400).json({
            error: 'invalid_alias',
            message: 'Please provide an alias.'
        });
    }

    const cleanAlias = alias.trim();

    const createBooking = db.transaction(() => {
        const existingBooking = db.prepare(`
            SELECT * FROM bookings
            WHERE sessionId = ? AND alias = ?
        `).get(sessionId, cleanAlias);

        if (existingBooking) {
            return { error: 'duplicate_booking' };
        }

        const result = db.prepare(`
            SELECT COUNT(*) AS count FROM bookings
            WHERE sessionId = ? AND status = 'confirmed'
        `).get(sessionId);

        if (result.count >= session.capacity) {
            return { error: 'session_full' };
        }

        const booking = db.prepare(`
            INSERT INTO bookings (sessionId, alias, status)
            VALUES (?, ?, 'confirmed')
        `).run(sessionId, cleanAlias);

        return { bookingId: booking.lastInsertRowid };
    });

    const result = createBooking.immediate();

    if (result.error === 'duplicate_booking') {
        return res.status(409).json({
            error: 'duplicate_booking',
            message: 'This alias has already booked this session.'
        });
    }

    if (result.error === 'session_full') {
        return res.status(409).json({
            error: 'session_full',
            message: 'This session is fully booked.'
        });
    }

    res.status(201).json({
        message: 'Booking confirmed!',
        bookingId: result.bookingId,
        sessionId,
        alias: cleanAlias,
        status: 'confirmed'
    });
});
// Cancel a booking
app.delete('/bookings/:id', (req, res) => {
    const bookingId = req.params.id;

    const booking = db.prepare(
        'SELECT * FROM bookings WHERE id = ?'
    ).get(bookingId);

    if (!booking) {
        return res.status(404).json({
            error: 'booking_not_found',
            message: 'This booking does not exist.'
        });
    }

    if (booking.status === 'cancelled') {
        return res.status(409).json({
            error: 'already_cancelled',
            message: 'This booking is already cancelled.'
        });
    }

    db.prepare(
        "UPDATE bookings SET status = 'cancelled' WHERE id = ?"
    ).run(bookingId);

    res.json({
        message: 'Booking cancelled successfully.',
        bookingId: Number(bookingId),
        status: 'cancelled'
    });
});
// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok'
    });
});
app.listen(3000, () => {
    console.log('StudySwap server running on http://localhost:3000');
});