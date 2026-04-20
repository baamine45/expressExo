const express = require('express');
const path = require('path');

const app = express();
const PORT = 4000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Middleware: restrict access to working hours (Mon-Fri, 9h-17h)
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay();   // 0=Sun, 1=Mon ... 5=Fri, 6=Sat
  const hour = now.getHours();

  const isWorkday = day >= 1 && day <= 5;
  const isWorkHour = hour >= 9 && hour < 17;

  if (isWorkday && isWorkHour) {
    return next();
  }

  res.status(503).render('closed', {
    title: 'Site fermé',
    day,
    hour
  });
});

app.get('/', (req, res) => {
  res.render('index', { title: 'Accueil' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Nos Services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Nous Contacter' });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
