# StudySwap

StudySwap is a REST API for managing study sessions and student bookings.

## Features

- List all study sessions
- View details of a session
- Book a session using a student alias
- Cancel a booking
- Prevent duplicate bookings
- Prevent booking when a session is full
- Validate aliases
- Check server health
- Store data in SQLite

## Technologies

- Node.js
- Express.js
- SQLite
- better-sqlite3

## Versions

- Node.js: v26.14.0
- npm: 11.21.3
- Express: 5.3.0
- better-sqlite3: 13.2.0

## Setup

Install dependencies:

    npm.cmd install

Seed the database:

    npm.cmd run seed

Start the server:

    npm.cmd start

The server runs at http://localhost:3000.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Welcome message |
| GET | /health | Health check |
| GET | /sessions | List sessions |
| GET | /sessions/:id | Get session details |
| POST | /sessions/:id/bookings | Book a session |
| DELETE | /bookings/:id | Cancel a booking |

## Booking Example

Send a POST request to /sessions/S1/bookings with this JSON body:

    {
      "alias": "student2"
    }

The API rejects duplicate bookings, full sessions, unknown sessions, and invalid aliases.

## Booking Rules

- A student alias can book a session only once.
- A booking is rejected if the session is full.
- Cancelling a confirmed booking frees a seat.
- Booking checks and insertion run in an immediate SQLite transaction to protect session capacity.

## Database

The application uses SQLite to store sessions and bookings. Data persists when the server restarts.