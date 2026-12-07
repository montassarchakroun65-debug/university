import { useState, useContext } from "react";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentContext";
import "./Etudiants.css";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  // données et fonctions CRUD viennent du contexte
  const {
    etudiants,
    loading,
    error,
    ajouterEtudiant,
    modifierEtudiant,
    supprimerEtudiant,
  } = useContext(StudentContext);

  // Ajouter un étudiant
  async function handleAjouter(nouvelEtudiant) {
    try {
      await ajouterEtudiant(nouvelEtudiant);
      setAfficherFormulaire(false);
    } catch (err) {
      console.error(err.message);
    }
  }

  // Modifier le prénom d'un étudiant (PUT avec l'objet complet)
  async function handleModifier(id) {
    const etudiant = etudiants.find((e) => e.id === id);
    const nouveauPrenom = prompt("Nouveau prénom :", etudiant.prenom);
    if (nouveauPrenom && nouveauPrenom.trim() !== "") {
      try {
        await modifierEtudiant(id, { ...etudiant, prenom: nouveauPrenom.trim() });
      } catch (err) {
        console.error(err.message);
      }
    }
  }

  // Supprimer un étudiant
  async function handleSupprimer(id) {
    try {
      await supprimerEtudiant(id);
    } catch (err) {
      console.error(err.message);
    }
  }

  const texte = recherche.toLowerCase();
  const etudiantsFiltres = etudiants.filter(
    (e) =>
      e.nom.toLowerCase().includes(texte) ||
      e.prenom.toLowerCase().includes(texte) ||
      e.filiere.toLowerCase().includes(texte)
  );

  // Gérer le chargement et les erreurs
  if (loading) {
    return <p style={{ textAlign: "center" }}>Chargement des étudiants...</p>;
  }

  return (
    <div className="container etudiants">
      <h1>Gestion des étudiants</h1>

      {error && <p style={{ color: "red", textAlign: "center" }}>Erreur : {error}</p>}

      <div className="actions">
        <input
          type="text"
          placeholder="Rechercher (nom, prénom, filière)..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button onClick={() => setAfficherFormulaire(!afficherFormulaire)}>
          {afficherFormulaire ? "Fermer le formulaire" : "+ Ajouter un étudiant"}
        </button>
      </div>

      {afficherFormulaire && <StudentForm onAjouterEtudiant={handleAjouter} />}

      <div className="liste">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            {...etudiant}
            onSupprimer={handleSupprimer}
            onModifier={handleModifier}
          />
        ))}
      </div>
    </div>
  );
}

export default Etudiants;
