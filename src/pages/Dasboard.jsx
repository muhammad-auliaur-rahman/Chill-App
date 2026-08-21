import { useState, useEffect } from "react";
import ModalAdmin from "../components/ModalAdmin";
import "../styles/Dasboard.css";

const Dasboard = () => {
  const [movies, setMovies] = useState(() => {
    const savedMovies = localStorage.getItem("chill_movies");
    return savedMovies
      ? JSON.parse(savedMovies)
      : [
          {
            id: 1,
            title: "The Batman",
            genre: "Movie",
            rating: 4.5,
            cover:
              "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("chill_movies", JSON.stringify(movies));
  }, [movies]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    title: "",
    genre: "",
    rating: "",
    cover: "",
  });

  const handleOpenAddModal = () => {
    setFormData({ id: null, title: "", genre: "", rating: "", cover: "" });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (movie) => {
    setFormData(movie);
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, cover: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) return;

    if (formData.id) {
      const updatedMovies = movies.map((movie) =>
        movie.id === formData.id ? formData : movie,
      );
      setMovies(updatedMovies);
    } else {
      const newMovie = {
        id: Date.now(),
        title: formData.title,
        genre: formData.genre || "Movie",
        rating: parseFloat(formData.rating) || 0.0,
        cover: formData.cover || "https://via.placeholder.com/150",
      };
      setMovies([...movies, newMovie]);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    const filteredMovies = movies.filter((movie) => movie.id !== id);
    setMovies(filteredMovies);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Admin Dashboard</h1>
        <button className="btn-add-film" onClick={handleOpenAddModal}>
          <ion-icon name="add-outline" class="text-xl"></ion-icon> Tambah Film
        </button>
      </div>

      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Cover</th>
              <th>Judul</th>
              <th>Genre</th>
              <th>Rating</th>
              <th style={{ textAlign: "center" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id}>
                <td>
                  <img
                    src={movie.cover}
                    alt={movie.title}
                    className="movie-cover"
                  />
                </td>
                <td className="movie-title">{movie.title}</td>
                <td className="movie-genre">{movie.genre}</td>
                <td className="movie-rating">{movie.rating}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="tombol btn-edit"
                      title="Edit"
                      onClick={() => handleOpenEditModal(movie)}
                    >
                      <ion-icon
                        name="create-outline"
                        class="text-lg"
                      ></ion-icon>
                    </button>
                    <button
                      className="tombol btn-delete"
                      title="Hapus"
                      onClick={() => handleDelete(movie.id)}
                    >
                      <ion-icon name="trash-outline" class="text-lg"></ion-icon>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Panggil komponen modal yang sudah modular */}
      <ModalAdmin
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        formData={formData}
        onChange={handleChange}
        onFileChange={handleFileChange}
      />
    </div>
  );
};

export default Dasboard;
