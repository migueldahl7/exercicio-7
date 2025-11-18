import { Link } from "react-router-dom";

export default function Guardians() {
  return (
    <div>
      <h2>Guardians</h2>
      <p>Filme de ação e ficção científica com uma equipe de heróis intergalácticos.</p>
      <Link to="/filmes">Voltar</Link>
    </div>
  );
}
