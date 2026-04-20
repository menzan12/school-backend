import { Request, Response } from "express";
import { getDB } from "../db";
import { IMatiere, MatiereSchema } from "../zode";

// CREATE : Ajouter une nouvelle matière
export const createMatiere = (req: Request, res: Response) => {
  const db = getDB();
  
  // Validation avec Zod
  const result = MatiereSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);

  const { nomM, coefficientM }: IMatiere = result.data;

  const sql = `INSERT INTO matiere (nomM, coefficientM) VALUES (?, ?)`;

  db.run(sql, [nomM, coefficientM], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    res.json({
      message: "Matière créée avec succès",
      id_matiere: this.lastID,
      nomM,
      coefficientM,
    });
  });
};

// GET ALL : Récupérer toutes les matières
export const getMatieres = (req: Request, res: Response) => {
  const db = getDB();
  const sql = `SELECT * FROM matiere ORDER BY nomM ASC`;

  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(rows);
  });
};

// GET BY ID : Récupérer une matière spécifique
export const getMatiereById = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);

  const sql = `SELECT * FROM matiere WHERE id_matiere = ?`;

  db.get(sql, [id], (err, row) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!row) return res.status(404).json({ message: "Matière non trouvée" });
    res.json(row);
  });
};

// UPDATE : Modifier une matière
export const updateMatiere = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);
  
  const result = MatiereSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);

  const { nomM, coefficientM }: IMatiere = result.data;

  const sql = `UPDATE matiere SET nomM = ?, coefficientM = ? WHERE id_matiere = ?`;

  db.run(sql, [nomM, coefficientM, id], function (err) {
    if (err) return res.status(500).json({ message: err.message });
    
    res.json({
      message: "Matière mise à jour",
      id_matiere: id,
      nomM,
      coefficientM,
    });
  });
};

// DELETE : Supprimer une matière
export const deleteMatiere = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);

  const sql = `DELETE FROM matiere WHERE id_matiere = ?`;

  db.run(sql, [id], function (err) {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Matière supprimée", id_matiere: id });
  });
};