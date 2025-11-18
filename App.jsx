import { BrowserRouter, Routes, Route } from "react-router-dom";
import Filmes from "./Filmes";
import Avatar from "./Avatar";
import Guardians from "./Guardians";
import Mario from "./Mario";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Lista de filmes */}
        <Route path="/filmes" element={<Filmes />} />

        {/* Páginas individuais */}
        <Route path="/filmes/avatar" element={<Avatar />} />
        <Route path="/filmes/guardians" element={<Guardians />} />
        <Route path="/filmes/mario" element={<Mario />} />

      </Routes>
    </BrowserRouter>
  );
}
