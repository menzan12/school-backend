import sqlite3 from "sqlite3";
import path from "path";

sqlite3.verbose();


//const dbPath = path.join(process.cwd(), "DB", "schooldb.db");
const dbPath = path.resolve(__dirname, "../DB/school.db");

console.log("📁 Chemin DB :", dbPath); // DEBUG
//console.log("📁 process.cwd():", process.cwd());
console.log("📁 DB Path:", dbPath);

console.log("DB utilisée:", dbPath);

let db: sqlite3.Database;

export const connectDB = () => {
  db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error("❌ Erreur connexion DB :", err.message);
    } else {
      console.log("✅ Connexion SQLite réussie");
    }
  });
};

export const getDB = () => {
  if (!db) {
    throw new Error("DB non initialisée");
  }
  return db;
};
