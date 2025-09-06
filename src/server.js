const express = require("express");
const path = require("path");

const app = express();

// Para interpretar JSON
app.use(express.json());
const itemsRouter = require("./routes/items");
app.use("/api/items", itemsRouter);


// Servir los archivos del frontend desde la carpeta "public"
app.use(express.static(path.join(__dirname, "..", "public")));

// Ruta de prueba
app.get("/api/hello", (req, res) => {
  res.json({ message: "Servidor funcionando 🚀" });
});

// Levantar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
