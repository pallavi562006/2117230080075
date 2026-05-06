# Stage 1: Priority Inbox

## Approach
To address the high volume of notifications, I implemented a custom sorting algorithm that prioritizes notifications based on two criteria: **Weight** and **Recency**.

1. **Weight Assignment**: I assigned numeric values to the notification types:
   - `Placement`: 3 (Highest)
   - `Result`: 2
   - `Event`: 1 (Lowest)
2. **Sorting Logic**: The notifications are first sorted by their assigned weight. If two notifications have the same weight, they are then sorted by their `Timestamp` in descending order (newest first).
3. **Data Constraint**: The final output is sliced to include only the top 10 most relevant notifications.

## Efficiency & Scalability
In this implementation, I used the native JavaScript `.sort()` method. However, to maintain the top 10 efficiently as new notifications arrive in real-time, a **Min-Heap** data structure would be more optimal. This would allow us to maintain the top elements in $O(\log n)$ time without re-sorting the entire dataset.

## Middleware Integration
The system utilizes a reusable **Logging Middleware** to track successful data fetches and process errors, providing full observability into the backend operations.
