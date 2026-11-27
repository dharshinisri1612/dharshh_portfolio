
const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");

router.post("/", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validate required fields
        if (
            ![name, email, subject, message].every(
                value => typeof value === "string" && value.trim()
            )
        ) {
            return res.status(400).json({
                message: "Please fill in all fields."
            });
        }

        // Check field lengths
        if (
            name.length > 100 ||
            email.length > 254 ||
            subject.length > 150 ||
            message.length > 3000
        ) {
            return res.status(400).json({
                message: "One or more fields are too long."
            });
        }

        // Save message in MongoDB
        await Contact.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            subject: subject.trim(),
            message: message.trim()
        });

        res.status(201).json({
            message: "Message saved successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Could not save your message."
        });
    }
});

module.exports = router;
