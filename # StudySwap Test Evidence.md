StudySwap Test Evidence

## 1. Health Check

Request: `GET /health`

Response:
```json
{
  "status": "ok"
}
```

## 2. List Sessions

Request: `GET /sessions`

Result: The API returned these sessions:
- S1 Algebra — capacity 3
- S2 Resume Review — capacity 2
- S3 Python — capacity 4

## 3. Full Session Rejection

Request: `POST /sessions/S1/bookings` with alias `student7`

Response:
```json
{
  "error": "session_full",
  "message": "This session is fully booked."
}
```

## 4. Cancellation and Successful Booking

Booking ID 3 was cancelled successfully.

After cancellation, the same `student7` booking request succeeded:
- Booking ID: 6
- Session ID: S1
- Alias: student7
- Status: confirmed

## 5. Duplicate Booking Rejection

A second booking attempt for `student7` in S1 returned:

```json
{
  "error": "duplicate_booking",
  "message": "This alias has already booked this session."
}
```

## 6. Unknown Session Rejection

Request: `POST /sessions/S99/bookings` with alias `student8`

Response:
```json
{
  "error": "session_not_found",
  "message": "This session does not exist."
}
```

## 7. Persistence After Restart

After stopping and restarting the server, booking ID 6 was still present in SQLite:

```json
{
  "id": 6,
  "sessionId": "S1",
  "alias": "student7",
  "status": "confirmed"
}
```
