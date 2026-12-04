# StudySwap Entity Relationship Diagram

```mermaid
erDiagram
    SESSIONS ||--o{ BOOKINGS : has

    SESSIONS {
        string id PK
        string title
        string start
        int capacity
    }

    BOOKINGS {
        int id PK
        string sessionId FK
        string alias
        string status
    }
```
## Capacity Enforcement

Booking capacity is checked inside a SQLite transaction in the booking API. The transaction checks for duplicate bookings, counts confirmed bookings, and inserts the new booking together. It uses an immediate transaction so concurrent booking requests are serialized before the checks run.