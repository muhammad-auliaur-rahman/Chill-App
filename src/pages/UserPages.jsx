import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MovieSection from "../components/MovieSection";
import { DaftarSaya } from "../Data/DataDummy";
import "../styles/userPages.css";

function UserPages() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isUsernameEditable, setIsUsernameEditable] = useState(false);
  const [isPasswordEditable, setIsPasswordEditable] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUsername(userData.username || "");
      setEmail(userData.email || "");
      setPassword(userData.password || "");
    }
  }, []);

  const handleSave = (e) => {
    e.preventDefault();

    const updatedUser = { username, email, password };
    localStorage.setItem("user", JSON.stringify(updatedUser));

    setIsUsernameEditable(false);
    setIsPasswordEditable(false);

    alert("Profil berhasil diperbarui!");
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Apakah kamu yakin ingin menghapus akun ini?")) {
      localStorage.removeItem("user");
      alert("Akun berhasil dihapus!");
      navigate("/");
    }
  };

  return (
    <div className="container">
      <div className="profile-container">
        <h1 className="page-title">Profil Saya</h1>

        <div className="profile-content">
          <div className="profile-form-section">
            <div className="avatar-wrapper">
              <img src="/profil.png" alt="Avatar" className="avatar-img" />
              <div className="avatar-action">
                <button className="btn-outline">Ubah Foto</button>
                <span className="avatar-note">Maksimal 2MB</span>
              </div>
            </div>

            <form className="form-group-container" onSubmit={handleSave}>
              <div className="input-group">
                <label>Nama Pengguna</label>
                <div className="input-with-icon">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={!isUsernameEditable}
                  />
                  <span
                    className="icon-edit"
                    onClick={() => setIsUsernameEditable(!isUsernameEditable)}
                    title="Klik untuk edit"
                  >
                    ✏️
                  </span>
                </div>
              </div>

              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled
                />
              </div>

              <div className="input-group">
                <label>Kata Sandi</label>
                <div className="input-with-icon">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={!isPasswordEditable}
                  />
                  <div className="btn-pw">
                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <ion-icon
                        name={showPassword ? "eye-outline" : "eye-off-outline"}
                      ></ion-icon>
                    </button>
                    <span
                      className="icon-edit"
                      onClick={() => setIsPasswordEditable(!isPasswordEditable)}
                      title="Klik untuk edit"
                    >
                      ✏️
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="button-group"
                style={{ display: "flex", gap: "12px" }}
              >
                <button type="submit" className="btn-primary">
                  Simpan
                </button>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={handleDeleteAccount}
                >
                  Hapus Akun
                </button>
              </div>
            </form>
          </div>

          <div className="subscription-section">
            <div className="sub-card inactive">
              <div className="sub-info">
                <img src="/Warning.png" alt="warning" />
                <div>
                  <h3>Saat ini anda belum berlangganan</h3>
                  <p>
                    Dapatkan Akses Tak Terbatas ke Ribuan Film dan Series
                    Kesukaan Kamu!
                  </p>
                </div>
              </div>
              <button className="btn-sub">Mulai Berlangganan</button>
            </div>
          </div>
        </div>
      </div>
      <div className="list-film">
        <MovieSection judul="Daftar Saya" dataFilm={DaftarSaya} />
      </div>
    </div>
  );
}

export default UserPages;
