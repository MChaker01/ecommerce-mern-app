// --- Import des dépendances nécessaires ---
// path est un module intégré à Node.js qui aide à manipuler les chemins de fichiers de manière fiable.
const path = require("path");
// Charge les variables d'environnement depuis le fichier .env dans process.env
require("dotenv").config();
const express = require("express"); // Framework pour construire le serveur web
const mongoose = require("mongoose"); // Outil pour interagir avec la base de données MongoDB
const cors = require("cors"); // Middleware pour autoriser les requêtes cross-origin (entre le frontend et le backend)

// --- Initialisation de l'application Express ---

// Crée une instance de l'application Express. C'est notre serveur principal.
const app = express();

// --- Middlewares globaux ---

// Permet à Express de comprendre et de traiter les requêtes avec un corps en JSON. Indispensable pour les API POST/PUT.
app.use(express.json());
// Permet à Express de comprendre les données de formulaires URL-encodées.
app.use(express.urlencoded({ extended: true }));
// Active CORS pour toutes les routes, autorisant notre frontend à communiquer avec ce backend.
app.use(cors());
// Middleware pour servir les fichiers statiques
// __dirname : C'est une variable en Node.js qui contient le chemin absolu du dossier où se trouve le fichier actuel (index.js)
// express.static(...) : C'est le middleware qui fait le travail. Il prend en argument le chemin du dossier à rendre public
// cette ligne construit un chemin propre et absolu vers le dossier des images,
app.use("/images", express.static(path.join(__dirname, "public/images")));

const productRoutes = require("./routes/productRoutes");

app.use("/api/products", productRoutes);

// --- Connexion à la base de données MongoDB ---

// Récupère l'URI de connexion depuis les variables d'environnement pour plus de sécurité.
const DB_URI = process.env.DB_URI;

mongoose
  .connect(DB_URI) // Tente de se connecter à la base de données.
  .then(() => {
    // Ce bloc s'exécute si la connexion réussit.
    console.log("✅ Connected to MongoDB successfully.");

    // --- Démarrage du serveur ---
    // On démarre le serveur UNIQUEMENT si la connexion à la BDD est réussie.
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Server successfully started on port ${PORT}`);
      console.log(`Local access : http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    // Ce bloc s'exécute si la connexion échoue.
    console.error("❌ MongoDB connection error: ", err);
    // Arrête immédiatement le processus Node.js avec un code d'erreur.
    // C'est une bonne pratique car si la BDD n'est pas là, l'application est inutilisable.
    process.exit(1);
  });
