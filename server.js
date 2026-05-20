const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const data = JSON.parse(fs.readFileSync("intents.json"));

function getBotResponse(message) {
    message = message.toLowerCase();

    for (let intent of data.intents) {
        for (let pattern of intent.patterns) {
            if (message.includes(pattern)) {
                return intent.responses[
                    Math.floor(Math.random() * intent.responses.length)
                ];
            }
        }
    }

    return "Sorry, I didn't understand that.";
}

app.post("/chat", (req, res) => {
    const userMessage = req.body.message;

    const botReply = getBotResponse(userMessage);

    res.json({
        response: botReply
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});