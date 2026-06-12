function ReminderList({ reminders, onToggle, onDelete }) {
  return (
    <div className="card">
      <h2>Medicine Reminders</h2>
      {reminders.length === 0 ? (
        <p>No reminders yet. Add one to keep track of medicines.</p>
      ) : (
        reminders.map((item) => (
          <div key={item._id} className={`reminder-item ${item.status}`}>
            <div>
              <strong>{item.title}</strong>
              <p>{item.medicine} {item.dosage && `• ${item.dosage}`} • {item.frequency}</p>
              <p>{item.date} at {item.time}</p>
              <p className="small-text">Status: {item.status}{item.notificationEnabled ? " • Notifications on" : " • Notifications off"}</p>
              {item.note && <p className="small-text">{item.note}</p>}
            </div>
            <div className="reminder-actions">
              <button onClick={() => onToggle(item._id)}>{item.taken ? "Mark Not Taken" : "Mark Taken"}</button>
              <button className="danger" onClick={() => onDelete(item._id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ReminderList;
