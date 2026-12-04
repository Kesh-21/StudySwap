# StudySwap API Documentation

Base URL: `http://localhost:3000`

## 1. Health Check

**GET** `/health`

Checks whether the server is running.

Success: `200 OK`

    {
      "status": "ok"
    }

## 2. List Sessions

**GET** `/sessions`

Returns all study sessions.

Success: `200 OK`

Returns an array of sessions. Each session contains `id`, `title`, `start`, and `capacity`.

## 3. Get One Session

**GET** `/sessions/:id`

Path parameter:
- `id`: Session ID, such as `S1`

Success: `200 OK`

Returns the session details: `id`, `title`, `start`, and `capacity`.

Error:
- `404 Not Found` — `session_not_found`: The session does not exist.

## 4. Book a Session

**POST** `/sessions/:id/bookings`

Path parameter:
- `id`: Session ID, such as `S1`

JSON request body:

    {
      "alias": "student2"
    }

Success: `201 Created`

Returns a confirmation message, `bookingId`, `sessionId`, `alias`, and `status`.

Errors:
- `400 Bad Request` — `invalid_alias`: An alias is missing or invalid.
- `404 Not Found` — `session_not_found`: The session does not exist.
- `409 Conflict` — `duplicate_booking`: This alias has already booked this session.
- `409 Conflict` — `session_full`: The session has no available seats.

Capacity and duplicate-booking checks, along with the booking insert, run inside an immediate SQLite transaction.

## 5. Cancel a Booking

**DELETE** `/bookings/:id`

Path parameter:
- `id`: Booking ID

Success: `200 OK`

Returns a cancellation confirmation, the `bookingId`, and status `cancelled`.

Errors:
- `404 Not Found` — `booking_not_found`: This booking does not exist.
- `409 Conflict` — `already_cancelled`: This booking is already cancelled.