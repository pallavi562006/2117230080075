import { Log } from './logging_middleware/index.js';

const fetchNotifications = async () => {
    const url = "http://20.207.122.201/evaluation-service/notifications";
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwYWxsYXZpLnMuMjAyMy5jc2JzQHJpdGNoZW5uYWkuZWR1LmluIiwiZXhwIjoxNzc4MDUxMDQ4LCJpYXQiOjE3NzgwNTAxNDgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJmMWNlYjY4NC02NTI3LTQzZjktOTFjNi0wZTU4NDc5ZjMzZGUiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJwYWxsYXZpIiwic3ViIjoiNDUzYzM5YmYtMzE0Yi00MTJhLWJmMWUtNmMxNDYyMWU5OTU3In0sImVtYWlsIjoicGFsbGF2aS5zLjIwMjMuY3Nic0ByaXRjaGVubmFpLmVkdS5pbiIsIm5hbWUiOiJwYWxsYXZpIiwicm9sbE5vIjoiMjExNzIzMDA4MDA3NSIsImFjY2Vzc0NvZGUiOiJCVENEcVQiLCJjbGllbnRJRCI6IjQ1M2MzOWJmLTMxNGItNDEyYS1iZjFlLTZjMTQ2MjFlOTk1NyIsImNsaWVudFNlY3JldCI6IkJ6Um5zcnJTVHNGVEdiZEgifQ.wSNZzAYFDN69QiwUdE4OeZ3xV9-Jh3BDhVt_hUllu2Y";

    try {
        const response = await fetch(url, {
            headers: { "Authorization": `Bearer ${token}` }
        });
        const data = await response.json();
        
        
        const weights = { "Placement": 3, "Result": 2, "Event": 1 };

        const sorted = data.notifications.sort((a, b) => {
            if (weights[b.Type] !== weights[a.Type]) {
                return weights[b.Type] - weights[a.Type];
            }
            return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

       
        const top10 = sorted.slice(0, 10);

       
        console.log("--- TOP 10 PRIORITY NOTIFICATIONS ---");
        console.table(top10);

       
        Log("frontend", "info", "page", `Fetched and sorted top 10 notifications`);

    } catch (error) {
        Log("frontend", "error", "api", `Failed to fetch notifications: ${error.message}`);
    }
};

fetchNotifications();