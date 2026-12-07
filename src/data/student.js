import saraImage from "../assets/Sara.jpg";
import maremImage from "../assets/Marem.jpg";
import montassarImage from "../assets/montassar.jpeg";

export const initialEtudiants = [
  {
    id: 1,
    prenom: "Montassar",
    nom: "Chakroun",
    email: "montassarchakroun65@gmail.com",
    telephone: "+216 99 999 999",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    ville: "Moknine",
    image: montassarImage,
  },
  {
    id: 2,
    prenom: "Sarra",
    nom: "Trabelsi",
    email: "sarra.trabelsi@gmail.com",
    telephone: "+216 22 345 678",
    filiere: "Licence Computer Science",
    anneeEtude: "1ère année",
    groupe: "LCS 1",
    ville: "Sousse",
    image: saraImage,
  },
  {
    id: 3,
    prenom: "Mariem",
    nom: "Khalfallah",
    email: "mariem.khalfallah@gmail.com",
    telephone: "+216 27 567 890",
    filiere: "Licence Business Computing",
    anneeEtude: "2ème année",
    groupe: "LBC 2",
    image: maremImage,
  },
];
