const express = require("express");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/me", auth, async (req, res) => {
  try {
    const user = req.user.toObject();
    delete user.password;
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/me", auth, async (req, res) => {
  try {
    const { concerns, doctors, medicalShops, appointments, emergencyContacts } = req.body;

    if (Array.isArray(concerns)) {
      req.user.concerns = concerns;
    }

    if (Array.isArray(doctors)) {
      req.user.doctors = doctors;
    }

    if (Array.isArray(medicalShops)) {
      req.user.medicalShops = medicalShops;
    }

    if (Array.isArray(appointments)) {
      req.user.appointments = appointments;
    }

    if (Array.isArray(emergencyContacts)) {
      req.user.emergencyContacts = emergencyContacts;
    }

    await req.user.save();
    const user = req.user.toObject();
    delete user.password;
    res.json({ message: "Profile updated", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/notifications", auth, async (req, res) => {
  try {
    req.user.notifications = req.user.notifications || [];
    res.json(req.user.notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/notifications/check", auth, async (req, res) => {
  try {
    req.user.notifications = req.user.notifications || [];

    req.user.notifications.unshift({
      message: "Good Morning! Please check today's medicines.",
      date: new Date().toISOString(),
      isRead: false,
    });

    await req.user.save();
    res.json({ message: "Check notification created", notifications: req.user.notifications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/history", auth, async (req, res) => {
  try {
    const history = (req.user.reminders || []).map((reminder) => ({
      id: reminder._id,
      title: reminder.title,
      medicine: reminder.medicine,
      dosage: reminder.dosage,
      frequency: reminder.frequency,
      date: reminder.date,
      time: reminder.time,
      status: reminder.status,
      taken: reminder.taken,
    }));
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/appointments", auth, async (req, res) => {
  try {
    res.json(req.user.appointments || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/appointments", auth, async (req, res) => {
  try {
    const { doctorName, appointmentDate, appointmentTime, hospitalName, note } = req.body;

    const appointment = {
      doctorName,
      appointmentDate,
      appointmentTime,
      hospitalName,
      note,
    };

    req.user.appointments = req.user.appointments || [];
    req.user.appointments.unshift(appointment);
    req.user.notifications = req.user.notifications || [];
    req.user.notifications.unshift({
      message: `You have an appointment with Dr. ${doctorName} on ${appointmentDate} at ${appointmentTime}.`,
      date: new Date().toISOString(),
      isRead: false,
    });

    await req.user.save();
    res.status(201).json({ message: "Appointment added", appointments: req.user.appointments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/appointments/:id", auth, async (req, res) => {
  try {
    req.user.appointments = req.user.appointments || [];
    const appointment = req.user.appointments.find((item) => item._id.toString() === req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    const { doctorName, appointmentDate, appointmentTime, hospitalName, note } = req.body;
    appointment.doctorName = doctorName || appointment.doctorName;
    appointment.appointmentDate = appointmentDate || appointment.appointmentDate;
    appointment.appointmentTime = appointmentTime || appointment.appointmentTime;
    appointment.hospitalName = hospitalName || appointment.hospitalName;
    appointment.note = note || appointment.note;

    await req.user.save();
    res.json({ message: "Appointment updated", appointment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/appointments/:id", auth, async (req, res) => {
  try {
    req.user.appointments = req.user.appointments || [];
    const originalLength = req.user.appointments.length;
    req.user.appointments = req.user.appointments.filter((item) => item._id.toString() !== req.params.id);

    if (req.user.appointments.length === originalLength) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    await req.user.save();
    res.json({ message: "Appointment removed", appointments: req.user.appointments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/emergency-contacts", auth, async (req, res) => {
  try {
    res.json(req.user.emergencyContacts || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/emergency-contacts", auth, async (req, res) => {
  try {
    const { relation, name, phone } = req.body;
    const contact = { relation, name, phone };

    req.user.emergencyContacts = req.user.emergencyContacts || [];
    req.user.emergencyContacts.unshift(contact);
    await req.user.save();

    res.status(201).json({ message: "Emergency contact added", emergencyContacts: req.user.emergencyContacts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/emergency-contacts/:id", auth, async (req, res) => {
  try {
    req.user.emergencyContacts = req.user.emergencyContacts || [];
    const contact = req.user.emergencyContacts.find((item) => item._id.toString() === req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Emergency contact not found" });
    }

    const { relation, name, phone } = req.body;
    contact.relation = relation || contact.relation;
    contact.name = name || contact.name;
    contact.phone = phone || contact.phone;

    await req.user.save();
    res.json({ message: "Emergency contact updated", contact });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/emergency-contacts/:id", auth, async (req, res) => {
  try {
    req.user.emergencyContacts = req.user.emergencyContacts || [];
    const originalLength = req.user.emergencyContacts.length;
    req.user.emergencyContacts = req.user.emergencyContacts.filter((item) => item._id.toString() !== req.params.id);

    if (req.user.emergencyContacts.length === originalLength) {
      return res.status(404).json({ message: "Emergency contact not found" });
    }

    await req.user.save();
    res.json({ message: "Emergency contact removed", emergencyContacts: req.user.emergencyContacts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
