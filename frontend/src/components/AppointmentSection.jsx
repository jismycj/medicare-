import { useState } from "react";

function AppointmentSection({ appointments, onCreate, onDelete }) {
  const [doctorName, setDoctorName] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onCreate({ doctorName, appointmentDate, appointmentTime, hospitalName, note });
    setDoctorName("");
    setAppointmentDate("");
    setAppointmentTime("");
    setHospitalName("");
    setNote("");
  };

  return (
    <div className="card">
      <h2>Appointment Reminder</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Doctor Name
          <input value={doctorName} onChange={(e) => setDoctorName(e.target.value)} required />
        </label>
        <div className="inline-grid-2">
          <label>
            Date
            <input value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} type="date" required />
          </label>
          <label>
            Time
            <input value={appointmentTime} onChange={(e) => setAppointmentTime(e.target.value)} type="time" required />
          </label>
        </div>
        <label>
          Hospital Name
          <input value={hospitalName} onChange={(e) => setHospitalName(e.target.value)} />
        </label>
        <label>
          Notes
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows="2" />
        </label>
        <button type="submit">Save Appointment</button>
      </form>
      <div className="profile-section">
        <h3>Upcoming Appointments</h3>
        {appointments.length === 0 ? (
          <p>No appointments scheduled.</p>
        ) : (
          <ul>
            {appointments.map((appointment) => (
              <li key={appointment._id}>
                <strong>Dr. {appointment.doctorName}</strong> at {appointment.hospitalName || "Hospital"}
                <p className="small-text">{appointment.appointmentDate} • {appointment.appointmentTime}</p>
                {appointment.note && <p className="small-text">{appointment.note}</p>}
                <button className="danger small-button" onClick={() => onDelete(appointment._id)}>Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default AppointmentSection;
