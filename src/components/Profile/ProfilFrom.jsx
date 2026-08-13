import { useState } from "react";
import "./ProfileForm.css";

export default function ProfileForm() {
  const [formData, setFormData] = useState({
    username: "William",
    email: "william1980@gmail.com",
    password: "••••••••••••••••",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="profile-form-section">
      <h2>Profil Saya</h2>

      <div className="avatar-wrapper">
        <div className="avatar-img"></div>
        <div>
          <button className="btn-upload">Ubah Foto</button>
          <p className="avatar-hint">Maksimal 2MB</p>
        </div>
      </div>

      <div className="input-group-container">
        <div className="input-box">
          <label>Nama Pengguna</label>
          <div className="input-field-row">
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
            />
            <span className="edit-icon">✏️</span>
          </div>
        </div>

        <div className="input-box">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="input-box">
          <label>Kata Sandi</label>
          <div className="input-field-row">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
            <span className="edit-icon">✏️</span>
          </div>
        </div>

        <button className="btn-save">Simpan</button>
      </div>
    </div>
  );
}
