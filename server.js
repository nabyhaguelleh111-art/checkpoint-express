const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// 1. Middleware personnalisé pour vérifier les heures de travail
const checkWorkingHours = (req, res, next) => {
  const now = new Date('2026-12-08T10:00:00'); // Mardi 10h00 (pour test)
  const day = now.getDay();   // 0 = Dimanche, 1 = Lundi, ..., 5 = Vendredi, 6 = Samedi
  const hour = now.getHours(); // 0 à 23

  const isWeekDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekDay && isWorkingHour) {
    next(); // Autorisé : on passe à la route demandée
  } else {
    res.status(403).send(`
      <div style="font-family: Arial; text-align: center; margin-top: 50px;">
        <h1>Site fermé</h1>
        <p>Notre application web est uniquement disponible du lundi au vendredi, de 9h à 17h.</p>
      </div>
    `);
  }
};

// 2. Servir les fichiers statiques (le CSS dans le dossier public)
app.use(express.static(path.join(__dirname, 'public')));

// 3. Appliquer le middleware horaire à toutes les routes suivantes
app.use(checkWorkingHours);

// 4. Définir les 3 routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// 5. Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
