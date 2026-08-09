const autocannon = require("autocannon");

const instance = autocannon({
    url: "http://localhost:3000",
    connections: 10,   // 10 users
    duration: 30        // 30 seconds
}, (err, result) => {

    if (err) {
        console.error('Error:',err);
        return;
    }

    console.log('Number of requests:', result.requests.total);
    console.log('Duration (second):', result.duration);
});

// Live progress
autocannon.track(instance, {
    renderProgressBar: true
});