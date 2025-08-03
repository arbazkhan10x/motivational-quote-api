const express = require("express");
const app = express();

const quotes = {
    happy: [
        "Keep smiling, it's contagious!",
        "Happiness is a choice -- choose it daily."
    ],
    sad: [
        "Tough times don't last, tough people do.",
        "It's okay to cry, but don't forget to wipe your tears and move forward."
    ],
    lazy: [
        "Stop scrolling, start doing!",
        "Your bed is not your destiny."
    ],
    default: [
        "Push yourself, because no one else will.",
        "Success doesn't come from comfort zones."
    ]
};

app.get("/quotes/:name", (req, res) => {
    const name = req.params.name;
    const mood = req.query.mood;

    const moodQuotes = quotes[mood] ||
    quotes.default;
    const random = Math.floor(Math.random() * moodQuotes.length);
    const selectedQuote = moodQuotes[random];

    res.send(`${name}, your ${mood || "motivational"} quote is: "${selectedQuote}"`);
});

app.listen(3000, () => {
    console.log("Server is listing on port 3000");
});