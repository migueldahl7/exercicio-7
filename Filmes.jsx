import { Link } from "react-router-dom";

export default function Filmes() {
  return (
    <div>
      <h1>Filmes 2025</h1>

      <ul>
        <li><Link to="/filmes/avatar">Avatar 3</Link></li>
        <li><Link to="/filmes/guardians">Guardians</Link></li>
        <li><Link to="/filmes/mario">Super Mario Bros</Link></li>
      </ul>
    </div>
  );
}
