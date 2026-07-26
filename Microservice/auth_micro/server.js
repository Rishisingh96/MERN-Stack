import express from "express";

const app = express();
const PORT = process.env.PORT || 5001;

app.get("/", (req, res) => {
    return res.json({
        message: "Auth Microservice is running",
    });
});

app.listen(PORT, () => {
    console.log(`Auth Microservice is running on port ${PORT}`);
});