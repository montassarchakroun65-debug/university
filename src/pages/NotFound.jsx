import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section style={{ textAlign: "center", margin: "40px 0" }}>
      <h1>404</h1>
      <p>Oups ! Cette page n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </section>
  );
}

export default NotFound;
