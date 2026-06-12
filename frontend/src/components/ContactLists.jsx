import { useEffect, useState } from "react";

function ContactLists({ profile, onSaveProfile, onSendCheck, notifications }) {
  const [concernsText, setConcernsText] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [doctorPhone, setDoctorPhone] = useState("");
  const [doctorSpecialty, setDoctorSpecialty] = useState("");
  const [doctorEditIndex, setDoctorEditIndex] = useState(null);
  const [shopName, setShopName] = useState("");
  const [shopPhone, setShopPhone] = useState("");
  const [shopAddress, setShopAddress] = useState("");
  const [shopEditIndex, setShopEditIndex] = useState(null);

  useEffect(() => {
    setConcernsText((profile?.concerns || []).join(", "));
  }, [profile]);

  const saveConcerns = () => {
    const concerns = concernsText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    onSaveProfile({
      concerns,
      doctors: profile.doctors,
      medicalShops: profile.medicalShops,
    });
  };

  const resetDoctorForm = () => {
    setDoctorName("");
    setDoctorPhone("");
    setDoctorSpecialty("");
    setDoctorEditIndex(null);
  };

  const addDoctor = () => {
    if (!doctorName && !doctorPhone) return;
    const updatedDoctors = [...(profile.doctors || [])];
    const doctorEntry = { name: doctorName, phone: doctorPhone, specialty: doctorSpecialty };

    if (doctorEditIndex !== null && updatedDoctors[doctorEditIndex]) {
      updatedDoctors[doctorEditIndex] = doctorEntry;
    } else {
      updatedDoctors.push(doctorEntry);
    }

    onSaveProfile({
      concerns: profile.concerns,
      doctors: updatedDoctors,
      medicalShops: profile.medicalShops,
    });
    resetDoctorForm();
  };

  const editDoctor = (index) => {
    const doctor = profile.doctors[index];
    if (!doctor) return;
    setDoctorName(doctor.name);
    setDoctorPhone(doctor.phone);
    setDoctorSpecialty(doctor.specialty);
    setDoctorEditIndex(index);
  };

  const deleteDoctor = (index) => {
    const updatedDoctors = (profile.doctors || []).filter((_, idx) => idx !== index);
    onSaveProfile({
      concerns: profile.concerns,
      doctors: updatedDoctors,
      medicalShops: profile.medicalShops,
    });
    if (doctorEditIndex === index) {
      resetDoctorForm();
    }
  };

  const resetShopForm = () => {
    setShopName("");
    setShopPhone("");
    setShopAddress("");
    setShopEditIndex(null);
  };

  const addShop = () => {
    if (!shopName && !shopPhone) return;
    const updatedShops = [...(profile.medicalShops || [])];
    const shopEntry = { name: shopName, phone: shopPhone, address: shopAddress };

    if (shopEditIndex !== null && updatedShops[shopEditIndex]) {
      updatedShops[shopEditIndex] = shopEntry;
    } else {
      updatedShops.push(shopEntry);
    }

    onSaveProfile({
      concerns: profile.concerns,
      doctors: profile.doctors,
      medicalShops: updatedShops,
    });
    resetShopForm();
  };

  const editShop = (index) => {
    const shop = profile.medicalShops[index];
    if (!shop) return;
    setShopName(shop.name);
    setShopPhone(shop.phone);
    setShopAddress(shop.address);
    setShopEditIndex(index);
  };

  const deleteShop = (index) => {
    const updatedShops = (profile.medicalShops || []).filter((_, idx) => idx !== index);
    onSaveProfile({
      concerns: profile.concerns,
      doctors: profile.doctors,
      medicalShops: updatedShops,
    });
    if (shopEditIndex === index) {
      resetShopForm();
    }
  };

  return (
    <div className="card">
      <h2>Profile & Contact Info</h2>
      <div className="profile-section">
        <label>
          Concerns / Notes
          <textarea value={concernsText} onChange={(e) => setConcernsText(e.target.value)} rows="3" />
        </label>
        <button onClick={saveConcerns}>Save Concerns</button>
      </div>

      <div className="profile-section">
        <h3>Doctor Contacts</h3>
        {(profile.doctors || []).length === 0 ? <p>No doctors added.</p> : (
          <ul>
            {profile.doctors.map((doctor, index) => (
              <li key={index}>
                <strong>{doctor.name}</strong> • {doctor.specialty} • {doctor.phone}
                <div className="inline-actions">
                  <button onClick={() => editDoctor(index)}>Edit</button>
                  <button className="danger" onClick={() => deleteDoctor(index)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="inline-grid">
          <input value={doctorName} onChange={(e) => setDoctorName(e.target.value)} placeholder="Doctor name" />
          <input value={doctorPhone} onChange={(e) => setDoctorPhone(e.target.value)} placeholder="Phone" />
          <input value={doctorSpecialty} onChange={(e) => setDoctorSpecialty(e.target.value)} placeholder="Specialty" />
        </div>
        <button onClick={addDoctor}>{doctorEditIndex !== null ? "Save Doctor" : "Add Doctor"}</button>
        {doctorEditIndex !== null && <button className="secondary" onClick={resetDoctorForm}>Cancel Edit</button>}
      </div>

      <div className="profile-section">
        <h3>Nearest Medical Shops</h3>
        {(profile.medicalShops || []).length === 0 ? <p>No shops added.</p> : (
          <ul>
            {profile.medicalShops.map((shop, index) => (
              <li key={index}>
                <strong>{shop.name}</strong> • {shop.address} • {shop.phone}
                <div className="inline-actions">
                  <button onClick={() => editShop(index)}>Edit</button>
                  <button className="danger" onClick={() => deleteShop(index)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="inline-grid">
          <input value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="Shop name" />
          <input value={shopPhone} onChange={(e) => setShopPhone(e.target.value)} placeholder="Phone" />
          <input value={shopAddress} onChange={(e) => setShopAddress(e.target.value)} placeholder="Address" />
        </div>
        <button onClick={addShop}>{shopEditIndex !== null ? "Save Shop" : "Add Medical Shop"}</button>
        {shopEditIndex !== null && <button className="secondary" onClick={resetShopForm}>Cancel Edit</button>}
      </div>

      <div className="profile-section">
        <h3>Notifications</h3>
        <button onClick={onSendCheck}>Create check reminder</button>
        {notifications.length === 0 ? <p>No notifications yet.</p> : (
          <ul>
            {notifications.slice(0, 5).map((item, index) => (
              <li key={index} className={item.isRead ? "read" : "unread"}>
                {item.message} <span className="small-text">{new Date(item.date).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ContactLists;
