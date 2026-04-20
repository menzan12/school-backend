import { Request, Response } from "express";
import { ClasseSchema, IClasse } from "../zode";
import { getDB } from "../db";

//CREATE (Créer une classe)

export const createClasse = (req: Request, res: Response) => {
  const db = getDB();
  const result = ClasseSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);

  const { libelle, capacite_max }: IClasse = result.data;

  const sql = `INSERT INTO classe(libelle, capacite_max) VALUES(?,?)`;
  db.run(sql, [libelle, capacite_max], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    res.json({
      message: "Classe créée",
      id_classe: this.lastID,
      libelle,
      capacite_max,
    });
  });
};

//UPDATE  (Modifier une classe)
export const updateClasse = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);
  const result = ClasseSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);

  const { libelle, capacite_max }: IClasse = result.data;

  const sql = `UPDATE classe SET libelle=?, capacite_max=? WHERE id_classe=?`;
  db.run(sql, [libelle, capacite_max, id], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    res.json({
      message: "Classe mis à jour",
      id_classe: id,
      libelle,
      capacite_max,
    });
  });
};

//DELETE   (supprimer une classe)
export const deleteClasse = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);

  const sql = `DELETE FROM classe WHERE id_classe=?`;
  db.run(sql, [id], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    res.json({ message: "Classe suprimée", id_classe: id });
  });
};

/*// GET récupéré toutes les Classes

export const getClasses = (req: Request, res: Response) => {
  const db = getDB();
  const sql = `SELECT * FROM classe`;

  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json({ message: "Liste des classes", data: rows });
  });
};*/

// GET Récupérer toutes les Classes
export const getClasses = (req: Request, res: Response) => {
  const db = getDB();
  const sql = `SELECT * FROM classe`;

  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json(rows);
  });
};

// GET récupéré une Classe par son ID

export const getClasseById = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);

  // Requête mise à jour avec la table 'etudiant'
  const sql = `
    SELECT 
      c.*,
      (SELECT GROUP_CONCAT(id_etudiant || ':' || nomE || ':' || prenomE || ':' || genreE) 
       FROM etudiant 
       WHERE id_classe = c.id_classe) as etudiants_raw,
      (SELECT GROUP_CONCAT(p.id_professeur || ':' || p.nomP || ':' || p.prenomP) 
       FROM professeur p
       JOIN Professeur_classe pc ON p.id_professeur = pc.id_professeur
       WHERE pc.id_classe = c.id_classe) as professeurs_raw
    FROM classe c
    WHERE c.id_classe = ?
  `;

  db.get(sql, [id], (err, row: any) => {
    if (err) return res.status(500).json({ message: err.message });
    if (!row) return res.status(404).json({ message: "Classe non trouvée" });

    // Formatage aligné sur IEtudiant et IProfesseur
    const formattedData = {
      id_classe: row.id_classe,
      libelle: row.libelle,
      capacite_max: row.capacite_max,
      
      // Transformation pour les étudiants (EtudiantSchema)
      etudiants: row.etudiants_raw 
        ? row.etudiants_raw.split(',').map((item: string) => {
            const [id_etud, nom, prenom, genre] = item.split(':');
            return { 
              id_etudiant: parseInt(id_etud), 
              nomE: nom, 
              prenomE: prenom,
              genreE: genre 
            };
          })
        : [],

      // Transformation pour les professeurs (ProfesseurSchema)
      professeurs: row.professeurs_raw 
        ? row.professeurs_raw.split(',').map((item: string) => {
            const [id_prof, nom, prenom] = item.split(':');
            return { 
              id_professeur: parseInt(id_prof), 
              nomP: nom, 
              prenomP: prenom 
            };
          })
        : []
    };

    res.json(formattedData);
  });
};

/*
import { Request, Response } from "express";
import { ClasseSchema, IClasse } from "../zode";
import { getDB } from "../db";

// CREATE (Créer une classe)
export const createClasse = (req: Request, res: Response) => {
  const db = getDB();
  const result = ClasseSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);

  const { libelle, capacite_max }: IClasse = result.data;

  const sql = `INSERT INTO classe(libelle, capacite_max) VALUES(?,?)`;
  db.run(sql, [libelle, capacite_max], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    // On renvoie l'objet classe directement pour le .push() de Redux
    res.status(201).json({
      id_classe: this.lastID,
      libelle,
      capacite_max,
    });
  });
};

// UPDATE (Modifier une classe)
export const updateClasse = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);
  const result = ClasseSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);

  const { libelle, capacite_max }: IClasse = result.data;

  const sql = `UPDATE classe SET libelle=?, capacite_max=? WHERE id_classe=?`;
  db.run(sql, [libelle, capacite_max, id], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    // On renvoie l'objet mis à jour pour que Redux remplace l'ancien
    res.json({
      id_classe: id,
      libelle,
      capacite_max,
    });
  });
};

// DELETE (Supprimer une classe)
export const deleteClasse = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);

  const sql = `DELETE FROM classe WHERE id_classe=?`;
  db.run(sql, [id], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    // On renvoie juste l'ID ou un succès, le Slice utilise l'ID pour filtrer
    res.json({ id_classe: id });
  });
};

// GET Récupérer toutes les Classes
export const getClasses = (req: Request, res: Response) => {
  const db = getDB();
  const sql = `SELECT * FROM classe`;

  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });

    // TRÈS IMPORTANT : On renvoie directement le tableau 'rows'
    // C'est ce qui règle l'erreur "classes.map is not a function"
    res.json(rows);
  });
};

// GET Récupérer une Classe par son ID
export const getClasseById = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);

  const sql = `SELECT * FROM classe WHERE id_classe=?`;

  db.get(sql, [id], (err, row) => {
    if (err) return res.status(500).json({ message: err.message });

    if (!row) return res.status(404).json({ message: "Classe non trouvée" });

    // On renvoie l'objet de la classe directement
    res.json(row);
  });
};

**/ 