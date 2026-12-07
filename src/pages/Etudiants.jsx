import { useState, useContext } from "react";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentContext";
import "./Etudiants.css";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  // la liste vient du contexte (source unique partagée)
  const { etudiants, setEtudiants } = useContext(StudentContext);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = { ...nouvelEtudiant, id: Date.now() };
    setEtudiants((anciens) => [...anciens, etudiantAvecId]);
    setAfficherFormulaire(false);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
  }

  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Nouveau prénom :");
    if (nouveauPrenom && nouveauPrenom.trim() !== "") {
      setEtudiants((anciens) =>
        anciens.map((e) =>
          e.id === id ? { ...e, prenom: nouveauPrenom.trim() } : e
        )
      );
    }
  }

  const texte = recherche.toLowerCase();
  const etudiantsFiltres = etudiants.filter(
    (e) =>
      e.nom.toLowerCase().includes(texte) ||
      e.prenom.toLowerCase().includes(texte) ||
      e.filiere.toLowerCase().includes(texte)
  );

  return (
    <div className="container etudiants">
      <h1>Gestion des étudiants</h1>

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

      {afficherFormulaire && <StudentForm onAjouterEtudiant={ajouterEtudiant} />}

      <div className="liste">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            {...etudiant}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
      </div>
    </div>
  );
}

export default Etudiants;
