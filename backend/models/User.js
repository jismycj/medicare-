const mongoose = require("mongoose");

const ReminderSchema = new mongoose.Schema({
    title: { type: String, required: true },
    medicine: { type: String, default: "" },
    dosage: { type: String, default: "" },
    frequency: { type: String, enum: ["daily", "weekly", "monthly", "once"], default: "daily" },
    date: { type: String, required: true },
    time: { type: String, required: true },
    note: { type: String, default: "" },
    notificationEnabled: { type: Boolean, default: true },
    status: { type: String, enum: ["pending", "taken", "missed"], default: "pending" },
}, { timestamps: true });

const AppointmentSchema = new mongoose.Schema({
    doctorName: { type: String, default: "" },
    appointmentDate: { type: String, required: true },
    appointmentTime: { type: String, required: true },
    hospitalName: { type: String, default: "" },
    note: { type: String, default: "" },
}, { timestamps: true });

const DoctorSchema = new mongoose.Schema({
    name: { type: String, default: "" },
    phone: { type: String, default: "" },
    specialty: { type: String, default: "" },
});

const ShopSchema = new mongoose.Schema({
    name: { type: String, default: "" },
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    distance: { type: String, default: "" },
    directionsUrl: { type: String, default: "" },
});

const EmergencyContactSchema = new mongoose.Schema({
    relation: { type: String, default: "" },
    name: { type: String, default: "" },
    phone: { type: String, default: "" },
});

const NotificationSchema = new mongoose.Schema({
    message: { type: String, default: "" },
    date: { type: String, default: "" },
    isRead: { type: Boolean, default: false },
});

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    concerns: {
        type: [String],
        default: [],
    },
    doctors: {
        type: [DoctorSchema],
        default: [],
    },
    medicalShops: {
        type: [ShopSchema],
        default: [],
    },
    reminders: {
        type: [ReminderSchema],
        default: [],
    },
    appointments: {
        type: [AppointmentSchema],
        default: [],
    },
    emergencyContacts: {
        type: [EmergencyContactSchema],
        default: [],
    },
    notifications: {
        type: [NotificationSchema],
        default: [],
    },
});

module.exports = mongoose.model("User", UserSchema);