const ModalAdmin = ({
  isOpen,
  onClose,
  onSubmit,
  formData,
  onChange,
  onFileChange,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">
            {formData.id ? "Edit Film" : "Tambah Film Baru"}
          </h2>
          <button className="btn-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label className="form-label">Judul Film</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={onChange}
              placeholder="Contoh: The Batman"
              className="form-input"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Genre</label>
              <input
                type="text"
                name="genre"
                value={formData.genre}
                onChange={onChange}
                placeholder="Action, Drama..."
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Rating</label>
              <input
                type="number"
                step="0.1"
                name="rating"
                value={formData.rating}
                onChange={onChange}
                placeholder="8.5"
                className="form-input"
              />
            </div>
          </div>

          {/* === BAGIAN INI YANG BERUBAH (DARI TEXT URL MENJADI FILE UPLOAD) === */}
          <div className="form-group">
            <label className="form-label">Upload Gambar Poster</label>
            <input
              type="file"
              accept="image/*"
              onChange={onFileChange}
              className="form-input"
              style={{ padding: "0.5rem" }}
            />
            {/* Pratinjau gambar */}
            {formData.cover && (
              <div style={{ marginTop: "0.5rem" }}>
                <img
                  src={formData.cover}
                  alt="Preview"
                  style={{
                    width: "50px",
                    height: "75px",
                    objectFit: "cover",
                    borderRadius: "4px",
                  }}
                />
              </div>
            )}
          </div>
          {/* ================================================================ */}

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-submit">
              {formData.id ? "Simpan Perubahan" : "Tambah"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalAdmin;
