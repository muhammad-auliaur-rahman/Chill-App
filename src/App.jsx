import Beranda from "./pages/Beranda";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Series from "./pages/Series";
import Film from "./pages/Film";
import DaftarSaya from "./pages/DaftarSaya";
import UserPages from "./pages/UserPages";
import Layout from "./components/Layout";
import Dasboard from "./pages/Dasboard";
import Langganan from "./pages/Langganan";

function App() {
  return (
    <>
      <Routes>
        <Route>
          <Route path="/" element={<Login />} />
          <Route path="/Register" element={<Register />} />
        </Route>
        <Route path="/dasboard" element={<Layout />}>
          <Route path="beranda" element={<Beranda />} />
          <Route path="series" element={<Series />} />
          <Route path="film" element={<Film />} />
          <Route path="daftarSaya" element={<DaftarSaya />} />
          <Route path="profile" element={<UserPages />} />
          <Route path="admin" element={<Dasboard />} />
          <Route path="langganan" element={<Langganan />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
