import { Request, Response } from "express";
import { getDB } from "../db";
import { EtudiantSchema, IEtudiant } from "../zode";

//CREATE (Créer Etudiant)
export const createEtudiant = (req: Request, res: Response) => {
  const db = getDB();

  const result = EtudiantSchema.safeParse(req.body);

  if (!result.success) return res.status(400).json(result.error);

  const { nomE, prenomE, genreE, date_naissance, id_classe }: IEtudiant =
    result.data;

  const sql = `INSERT INTO etudiant(nomE, prenomE, genreE, date_naissance, id_classe) 
               VALUES(?, ?, ?, ?, ?)`;

  db.run(
    sql,
    [nomE, prenomE, genreE, date_naissance, id_classe],
    function (err) {
      if (err) return res.status(500).json({ message: err.message });

      res.json({
        message: "Étudiant créé",
        id_etudiant: this.lastID,
        nomE,
        prenomE,
        genreE,
        date_naissance,
        id_classe,
      });
    },
  );
};

//UPDATE  (Modifier Etudiant)
export const updateEtudiant = (req: Request, res: Response) => {
  const db = getDB();

  const id = Number(req.params.id);
  const result = EtudiantSchema.safeParse(req.body);

  if (!result.success) return res.status(400).json(result.error);

  const { nomE, prenomE, genreE, date_naissance, id_classe }: IEtudiant =
    result.data;

  const sql = `UPDATE etudiant 
               SET nomE=?, prenomE=?, genreE=?, date_naissance=?, id_classe=?
               WHERE id_etudiant=?`;

  db.run(
    sql,
    [nomE, prenomE, genreE, date_naissance, id_classe, id],
    function (err) {
      if (err) return res.status(500).json({ message: err.message });

      res.json({
        message: "Étudiant mis à jour",
        id_etudiant: id,
        nomE,
        prenomE,
        genreE,
        date_naissance,
        id_classe,
      });
    },
  );
};

//DELETE   (supprimer Etudiant)
export const deleteEtudiant = (req: Request, res: Response) => {
  const db = getDB();

  const id = Number(req.params.id);

  const sql = `DELETE FROM etudiant WHERE id_etudiant=?`;

  db.run(sql, [id], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    res.json({ message: "Étudiant supprimé", id_etudiant: id });
  });
};

// GET récupéré touts les Etudiants
export const getEtudiants = (req: Request, res: Response) => {
  const db = getDB();

  const sql = `SELECT * FROM etudiant`;

  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });

    
    console.log(rows);
    res.json(rows)
  });
};

//GET récupéré un Etudiant son ID
export const getEtudiantById = (req: Request, res: Response) => {
  const db = getDB();

  const id = Number(req.params.id);

  const sql = `SELECT * FROM etudiant WHERE id_etudiant=?`;

  db.get(sql, [id], (err, row) => {
    if (err) return res.status(500).json({ message: err.message });

    if (!row) return res.status(404).json({ message: "Étudiant non trouvé" });

    res.json({ message: "Étudiant trouvé", data: row });
  });
};
