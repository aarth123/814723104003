# Stage 1
Endpoints:
POST /notifications
GET /notifications
PUT /notifications/:id/read
Used pagination and filtering.
Realtime can be done using polling or websockets.

# Stage 2
Used MongoDB because schema is flexible.

# Stage 3
Query is slow because no index.
Added index on studentId and isRead.

# Stage 4
DB load high because of frequent fetch.
Solutions:
 pagination
 caching
 reduce API calls

# Stage 5
Problem:
All operations are synchronous.
Solution:
Make email + push async (queue based).

# Stage 6
Priority:
Placement > Result > Event
Sort using priority + timestamp.