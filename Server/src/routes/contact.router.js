const express = require("express");
const Contact = require("../models/contact.model");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email and message are required" });
    }

    const entry = await Contact.create({
      name,
      email,
      phone: phone || "",
      subject: subject || "General Inquiry",
      message,
      type: "contact",
    });

    res.status(201).json({ message: "Message sent! Our team will reach out soon.", entry });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/newsletter", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    await Contact.create({ email, type: "newsletter" });
    res.status(201).json({ message: "Subscribed to JobNova updates!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
