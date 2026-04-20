import express from "express";
import { connectDB, getDB } from "./src/db";
import classeRoute from "./src/routes/classe.route"
import etudiantRoute from "./src/routes/etudiant.route"
import professeurRoute from "./src/routes/professeur.route"
import matiereRoute from "./src/routes/matiere.route"
import noteRoute from "./src/routes/note.route"
import cors from "cors"

const app = express();
const PORT = 3000;


/*app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);*/
app.use(cors())
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Gestion École Opérationnelle!");
});

//Route
app.use("/api", classeRoute);
app.use("/api", etudiantRoute);
app.use("/api", matiereRoute);
app.use("/api", professeurRoute);
app.use("/api", noteRoute);


//TEST DB
app.get("/test-db", (req, res) => {
  const db = getDB();

  db.all(
    "SELECT name FROM sqlite_master WHERE type='table'",
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json(rows);
    },
  );
});

//START SERVER
const start = async () => {
  try {
    connectDB();
    app.listen(PORT, () => {
      console.log(`Serveur lancé sur http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Échec du démarrage:", error);
  }
};

start();
