import { useState } from "react";

function ReminderForm({ onSave }) {
  const [title, setTitle] = useState("");
  const [medicine, setMedicine] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("daily");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notificationEnabled, setNotificationEnabled] = useState(true);
  const [note, setNote] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave({ title, medicine, dosage, frequency, date, time, notificationEnabled, note });
    setTitle("");
    setMedicine("");
    setDosage("");
    setFrequency("daily");
    setDate("");
    setTime("");
    setNotificationEnabled(true);
    setNote("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Create Reminder</h2>
      <label>
        Reminder Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label>
        Medicine Name
        <input value={medicine} onChange={(e) => setMedicine(e.target.value)} required />
      </label>
      <div className="inline-grid-2">
        <label>
          Dosage
          <input value={dosage} onChange={(e) => setDosage(e.target.value)} placeholder="e.g. 500mg" />
        </label>
        <label>
          Frequency
          <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="once">Once</option>
          </select>
        </label>
      </div>
      <div className="inline-grid-2">
        <label>
          Date
          <input value={date} onChange={(e) => setDate(e.target.value)} type="date" required />
        </label>
        <label>
          Time
          <input value={time} onChange={(e) => setTime(e.target.value)} type="time" required />
        </label>
      </div>
      <label>
        Enable Notification
        <input
          type="checkbox"
          checked={notificationEnabled}
          onChange={(e) => setNotificationEnabled(e.target.checked)}
        />
      </label>
      <label>
        Notes
        <textarea value={note} onChange={(e) => setNote(e.target.value)} rows="3" />
      </label>
      <button type="submit">Save Reminder</button>
    </form>
  );
}

export default ReminderForm;
