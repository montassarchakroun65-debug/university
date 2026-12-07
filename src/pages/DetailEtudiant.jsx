import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import "./DetailEtudiant.css";

function DetailEtudiant() {
  const { id } = useParams(); // l'id vient de l'URL : /etudiants/:id
  const { etudiants, loading, error } = useContext(StudentContext);

  // String() des deux côtés : fonctionne avec id numérique ou texte
  const etudiant = etudiants.find((e) => String(e.id) === String(id));

  if (loading) return <p style={{ textAlign: "center" }}>Chargement...</p>;
  if (error && !etudiant) return <p style={{ textAlign: "center", color: "red" }}>Erreur : {error}</p>;

  if (!etudiant) {
    return (
      <section className="detail-etudiant">
        <h2>Étudiant introuvable !</h2>
        <Link className="retour-link" to="/etudiants">
          ← Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-etudiant">
      <Link className="retour-link" to="/etudiants">
        ← Retour à la liste
      </Link>

      <h2>Détails de l'étudiant</h2>

      {etudiant.image && <img src={etudiant.image} alt="Photo de l'étudiant" />}

      <p><strong>Nom :</strong> {etudiant.nom}</p>
      <p><strong>Prénom :</strong> {etudiant.prenom}</p>
      <p><strong>Email :</strong> {etudiant.email}</p>
      <p><strong>Téléphone :</strong> {etudiant.telephone}</p>
      <p><strong>Filière :</strong> {etudiant.filiere}</p>
      <p><strong>Année :</strong> {etudiant.anneeEtude}</p>
      <p><strong>Groupe :</strong> {etudiant.groupe}</p>
      <p><strong>Ville :</strong> {etudiant.ville || "Non renseignée"}</p>
    </section>
  );
}

export default DetailEtudiant;
