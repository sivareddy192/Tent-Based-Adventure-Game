const express = require("express");
const path = require("path");
const app = express();
const port = 4000;

// Better/Excellent Story Lines
const story = [
    "You open your eyes to the gentle glow of sunrise spilling across a quiet meadow.",
    "Golden light dances on the tall grass while distant mountains stand silent and watchful.",
    "A narrow trail appears ahead, lined with blooming flowers that shimmer with morning dew.",
    "Soon, you hear the cheerful song of birds and the soft bubbling of a hidden stream nearby.",
    "Two choices emerge before you: follow the bright trail toward the mountains, or wander beside the peaceful stream.",
    "You take a deep breath and step forward, feeling courage grow with every heartbeat.",
    "An old traveler smiles warmly, offering wisdom and guiding you toward your true path.",
    "Congratulations! Your journey ends with newfound strength, hope, and the promise of many adventures to come.git branch -M main"
];


// Serve index.html directly from main folder
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Endpoint to send story data
app.get("/story", (req, res) => {
    res.json(story);
});

// Start the server
app.listen(port, () => {
    console.log(`Adventure game running at http://localhost:${port}`);
});