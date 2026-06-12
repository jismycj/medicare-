import { useEffect, useState } from "react";
import ReminderForm from "./ReminderForm";
import ReminderList from "./ReminderList";
import ContactLists from "./ContactLists";
import AppointmentSection from "./AppointmentSection";
import EmergencyContacts from "./EmergencyContacts";

function Dashboard({ token, onLogout, refreshProfile, apiUrl }) {
  const [profile, setProfile] = useState(null);
  const [reminders, setReminders] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const apiFetch = async (path, options = {}) => {
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
    if (options.body && typeof options.body !== "string") {
      options.body = JSON.stringify(options.body);
    }

    const response = await fetch(`${apiUrl}${path}`, { ...options, headers });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Server error");
    }
    return data;
  };

  const loadAll = async () => {
    try {
      setLoading(true);
      const [profileData, remindersData, notificationsData, appointmentsData, emergencyContactsData] = await Promise.all([
        apiFetch("/user/me"),
        apiFetch("/reminders"),
        apiFetch("/user/notifications"),
        apiFetch("/user/appointments"),
        apiFetch("/user/emergency-contacts"),
      ]);
      setProfile(profileData);
      setReminders(remindersData);
      setNotifications(notificationsData);
      setAppointments(appointmentsData);
      setEmergencyContacts(emergencyContactsData);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleSaveProfile = async (payload) => {
    try {
      await apiFetch("/user/me", { method: "PUT", body: payload });
      await loadAll();
      await refreshProfile();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCreateReminder = async (reminder) => {
    try {
      const data = await apiFetch("/reminders", { method: "POST", body: reminder });
      setReminders(data.reminders);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCreateAppointment = async (appointment) => {
    try {
      const data = await apiFetch("/user/appointments", { method: "POST", body: appointment });
      setAppointments(data.appointments);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteAppointment = async (id) => {
    try {
      const data = await apiFetch(`/user/appointments/${id}`, { method: "DELETE" });
      setAppointments(data.appointments);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAddEmergencyContact = async (contact) => {
    try {
      const data = await apiFetch("/user/emergency-contacts", { method: "POST", body: contact });
      setEmergencyContacts(data.emergencyContacts);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteEmergencyContact = async (id) => {
    try {
      const data = await apiFetch(`/user/emergency-contacts/${id}`, { method: "DELETE" });
      setEmergencyContacts(data.emergencyContacts);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleReminder = async (id) => {
    try {
      await apiFetch(`/reminders/${id}/toggle`, { method: "PUT" });
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteReminder = async (id) => {
    try {
      await apiFetch(`/reminders/${id}`, { method: "DELETE" });
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSendCheck = async () => {
    try {
      const data = await apiFetch("/user/notifications/check", { method: "POST" });
      setNotifications(data.notifications);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-shell">
        <div className="dashboard-card">
          <p>Loading your reminders and contacts…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <div className="header-brand">
          <img src="/logo.svg" alt="MediCare Logo" className="logo-img" />
          <div>
            <h1>MediCare Reminder</h1>
            <p>Welcome back, {profile?.name || "user"}.</p>
          </div>
        </div>
        <button className="secondary" onClick={onLogout}>Sign Out</button>
      </header>

      {error && <div className="error-message">{error}</div>}

      <div className="dashboard-grid">
        <div>
          <ReminderForm onSave={handleCreateReminder} />
          <ReminderList reminders={reminders} onToggle={handleToggleReminder} onDelete={handleDeleteReminder} />
        </div>
        <div>
          <AppointmentSection appointments={appointments} onCreate={handleCreateAppointment} onDelete={handleDeleteAppointment} />
          <EmergencyContacts contacts={emergencyContacts} onAdd={handleAddEmergencyContact} onDelete={handleDeleteEmergencyContact} />
          <ContactLists profile={profile || {}} onSaveProfile={handleSaveProfile} onSendCheck={handleSendCheck} notifications={notifications} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
