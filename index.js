const express = require("express");
const app = express();
app.use(express.json());

// Guardar datos de jugadores en memoria
let playersData = {};

// Endpoint para guardar datos
app.post("/save", (req, res) => {
  const { userId, coins, level } = req.body;
  playersData[userId] = { coins, level };
  console.log("Datos guardados:", playersData);
  res.json({ success: true });
});

// Endpoint para cargar datos
app.get("/load", (req, res) => {
  const userId = req.query.userId;
  const data = playersData[userId] || { coins: 0, level: 0 };
  res.json(data);
});

// Render asigna un puerto automáticamente
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});
