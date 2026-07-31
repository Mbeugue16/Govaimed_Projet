// server.js
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const connectDB = require('./config/db');
const routes = require('./Routes/routes');

// Connexion à la base de données
connectDB();

// Application Express
const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://govaimed-projet-34fc-nine.vercel.app'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Route de bienvenue
app.get('/', (req, res) => {
  res.json({ message: 'API is running...' });
});

// Routes API
app.use('/api', routes);

// Gestion des routes inconnues (404)
app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

// Gestion globale des erreurs
app.use((err, req, res, next) => {
  console.error('Erreur serveur:', err);

  // Erreur MongoDB (doublon, validation, etc.)
  if (err.name === 'MongoServerError') {
    return res.status(400).json({
      message: err.message,
      errorName: err.name,
      code: err.code
    });
  }

  // Erreur de validation Mongoose
  if (err.name === 'ValidationError') {
    const validationErrors = {};
    Object.values(err.errors).forEach(e => {
      validationErrors[e.path] = {
        message: e.message,
        kind: e.kind
      };
    });
    return res.status(400).json({
      message: 'Erreur de validation',
      validationErrors
    });
  }

  // Erreur par défaut
  res.status(500).json({
    message: err.message || 'Erreur interne du serveur'
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`URL API: http://localhost:${PORT}/api`);
});

// Gestion des erreurs de connexion non attrapées
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  // Optionnel: fermer le serveur proprement
});