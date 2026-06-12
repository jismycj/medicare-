const express = require("express");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    res.json(req.user.reminders || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { title, medicine, dosage, frequency, date, time, note, notificationEnabled } = req.body;
    const reminder = {
      title,
      medicine,
      dosage,
      frequency: frequency || "daily",
      date,
      time,
      note,
      notificationEnabled: notificationEnabled !== false,
      taken: false,
      status: "pending",
    };

    // Ensure arrays exist on the document to avoid runtime errors
    req.user.reminders = req.user.reminders || [];
    req.user.notifications = req.user.notifications || [];

    req.user.reminders.unshift(reminder);
    req.user.notifications.unshift({
      message: `New medicine reminder added for ${title}`,
      date: new Date().toISOString(),
      isRead: false,
    });

    await req.user.save();
    res.status(201).json({ message: "Reminder added", reminders: req.user.reminders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const { title, medicine, dosage, frequency, date, time, note, notificationEnabled } = req.body;
    req.user.reminders = req.user.reminders || [];
    const reminder = req.user.reminders.find((item) => item._id.toString() === req.params.id);

    if (!reminder) {
      return res.status(404).json({ message: "Reminder not found" });
    }

    reminder.title = title || reminder.title;
    reminder.medicine = medicine || reminder.medicine;
    reminder.dosage = dosage || reminder.dosage;
    reminder.frequency = frequency || reminder.frequency;
    reminder.date = date || reminder.date;
    reminder.time = time || reminder.time;
    reminder.note = note || reminder.note;
    if (notificationEnabled !== undefined) {
      reminder.notificationEnabled = notificationEnabled;
    }

    await req.user.save();
    res.json({ message: "Reminder updated", reminder });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id/toggle", auth, async (req, res) => {
  try {
    req.user.reminders = req.user.reminders || [];
    req.user.notifications = req.user.notifications || [];
    const reminder = req.user.reminders.find((item) => item._id.toString() === req.params.id);

    if (!reminder) {
      return res.status(404).json({ message: "Reminder not found" });
    }

    reminder.taken = !reminder.taken;
    reminder.status = reminder.taken ? "taken" : "pending";
    req.user.notifications.unshift({
      message: `Reminder ${reminder.title} marked as ${reminder.taken ? "taken" : "not taken"}`,
      date: new Date().toISOString(),
      isRead: false,
    });

    await req.user.save();
    res.json({ message: "Reminder updated", reminder });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    req.user.reminders = req.user.reminders || [];
    const originalLength = req.user.reminders.length;
    req.user.reminders = req.user.reminders.filter((item) => item._id.toString() !== req.params.id);

    if (req.user.reminders.length === originalLength) {
      return res.status(404).json({ message: "Reminder not found" });
    }

    await req.user.save();
    res.json({ message: "Reminder removed", reminders: req.user.reminders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
