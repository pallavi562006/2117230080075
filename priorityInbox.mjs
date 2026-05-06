import { Log } from './logger.js';

const WEIGHTS = { 'Placement': 3000, 'Result': 2000, 'Event': 1000 };

async function getPriorityNotifications(n = 10) {
    console.log("Fetching from API...");
    try {
        const response = await fetch('http://20.207.122.201/evaluation-service/notifications');
        const data = await response.json();
        
        // DEBUG: Let's see what the data actually looks like
        console.log("Full API Response:", JSON.stringify(data).substring(0, 200));

        // Fix: Check if notifications exists, otherwise try using 'data' if it's already an array
        const notificationArray = data.notifications || data;

        if (!Array.isArray(notificationArray)) {
            throw new Error("API did not return an array of notifications");
        }

        console.log(`Data received: ${notificationArray.length} items`);

        const scored = notificationArray.map(notif => ({
            ...notif,
            score: (WEIGHTS[notif.Type] || 0) + new Date(notif.Timestamp).getTime()
        }));

        const topN = scored.sort((a, b) => b.score - a.score).slice(0, n);

        console.table(topN.map(({ID, Type, Message, Timestamp}) => ({Type, Message, Timestamp})));

        Log("frontend", "info", "notifications", "Top 10 processed").catch(e => {});

    } catch (error) {
        console.error("Error occurred:", error.message);
    }
}

getPriorityNotifications(10);