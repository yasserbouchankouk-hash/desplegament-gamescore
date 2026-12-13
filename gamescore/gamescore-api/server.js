//App
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json()); // Tradueix el JSON en un objecte JavaScript utilitzable

//Indica a l'API que pot acceptar peticions de fora (CORS)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

//Dades en memòria
const players = [];
const scores = [];

//Routes
app.post('/player', (req, res) => {
  const name = req.body.name;
  if (!name) {
    return res.status(400).json({ error: 'Cal indicar el camp "name"' });
  }
  const player = { id: players.length + 1, name: name };
  players.push(player);
  res.status(201).json(player);
});

app.post('/score', (req, res) => {
  const playerId = Number(req.body.playerId);
  const points = Number(req.body.points);
  const player = players.find((p) => p.id === playerId);
  if (!player || Number.isNaN(points)) {
    return res.status(400).json({ error: 'playerId inexistent o points no numèric' });
  }
  scores.push({ playerId: playerId, name: player.name, points: points });
  res.status(201).json({ ok: true });
});

app.get('/leaderboard', (req, res) => {
  const top = [...scores].sort((a, b) => b.points - a.points).slice(0, 10);
  res.json(top);
});

//Listen
app.listen(PORT, () => {
  console.log(`GameScore API escoltant al port ${PORT}`);
});
