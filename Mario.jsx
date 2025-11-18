import { Link } from "react-router-dom";

export default function Mario() {
  return (
    <div>
      <h2>Super Mario Bros</h2>
      <p>Mario e Luigi embarcam em uma aventura no Reino Cogumelo.</p>
      <Link to="/filmes">Voltar</Link>
    </div>
  );
}
