const express = require("express");
const router = express.Router();
const Subscriber = require("../models/Subscriber");

// POST /api/subscribers — save new subscriber
router.post("/", async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!email) {
            return res.status(400).json({ error: "Email is required." });
        }

        const existing = await Subscriber.findOne({ email });
        if (existing) {
            return res.status(409).json({ error: "You are already subscribed!" });
        }

        const subscriber = new Subscriber({ name, email });
        await subscriber.save();

        res.status(201).json({ message: "Subscribed successfully! 🎵" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/subscribers — get all subscribers (admin use)
router.get("/", async (req, res) => {
    try {
        const subscribers = await Subscriber.find().sort({ createdAt: -1 });
        res.json(subscribers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
