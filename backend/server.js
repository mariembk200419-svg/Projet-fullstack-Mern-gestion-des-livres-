// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connexion MongoDB
mongoose.connect("mongodb://localhost:27017/bookmanager", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connecté"))
.catch((err) => console.log("❌ Erreur MongoDB :", err));

// Brancher le router
app.use("/api/books", bookRoutes);

// Démarrage du serveur
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur backend sur http://localhost:${PORT}`);
});
