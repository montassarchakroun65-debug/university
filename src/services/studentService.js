const API_URL = "http://localhost:3000/students";

// Récupérer tous les étudiants (GET)
export async function getStudents() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Erreur lors du chargement des étudiants");
  }
  return await response.json();
}

// Ajouter un étudiant (POST)
export async function addStudent(etudiant) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(etudiant),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout");
  }
  return await response.json();
}

// Modifier un étudiant (PUT)
export async function updateStudent(id, etudiant) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(etudiant),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de la modification");
  }
  return await response.json();
}

// Supprimer un étudiant (DELETE)
export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!response.ok) {
    throw new Error("Erreur lors de la suppression");
  }
}
