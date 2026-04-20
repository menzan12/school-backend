import { Request, Response } from "express"
import { getDB } from "../db"
import { IProfesseur, ProfesseurSchema } from "../zode"


// CREATE : Créer un professeur et assigner sa matière

export const createProfesseur = (req: Request, res: Response) => {
  const db = getDB();
  const result = ProfesseurSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json(result.error);
  }

  const { nomP, prenomP }: IProfesseur = result.data;

  // On récupère plusieurs matières depuis le body
  const id_matieres: number[] = req.body.id_matieres || [];

  const sql = `INSERT INTO professeur(nomP, prenomP) VALUES(?,?)`;

  db.run(sql, [nomP, prenomP], function (err) {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    const id_professeur = this.lastID;

    // On parcourt toutes les matières envoyées
    id_matieres.forEach((id_matiere) => {
      const sqlMatiere = `
        INSERT INTO Professeur_matiere(id_professeur, id_matiere)
        VALUES(?,?)
      `;

      db.run(sqlMatiere, [id_professeur, id_matiere], (err) => {
        if (err) {
          console.error(
            `Erreur liaison matière ${id_matiere}:`,
            err.message,
          );
        }
      });
    });

    res.json({
      message: "Professeur créé avec succès",
      id_professeur,
      nomP,
      prenomP,
      id_matieres,
    });
  });
};

/*
export const createProfesseur = (req: Request, res: Response) => {
    const db = getDB()
    const result = ProfesseurSchema.safeParse(req.body)
    if(!result.success) return res.status(400).json(result.error)

    const {nomP, prenomP}: IProfesseur = result.data
    // On récupère l'id_matiere du body
     const id_matiere = req.body.id_matiere;

    const sql = `INSERT INTO professeur(nomP, prenomP) VALUES(?,?)`
    db.run(sql,[nomP,prenomP], function(err) {
        if(err) return res.status(500).json({message: err.message})

           const id_professeur = this.lastID;
              if (id_matiere) {
      const sqlMatiere = `INSERT INTO Professeur_matiere(id_professeur, id_matiere) VALUES(?,?)`;
      db.run(sqlMatiere, [id_professeur, id_matiere], (err) => {
        if (err) console.error("Erreur liaison matière:", err.message);
      });
    }

    res.json({
        message: "professeur créée",
        id_professeur,
        nomP,
        prenomP,
         id_matiere
    })
    })
}

// CREATE : Créer un professeur et assigner PLUSIEURS matières
export const createProfesseur = (req: Request, res: Response) => {
  const db = getDB();
  const result = ProfesseurSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);

  const { nomP, prenomP } = result.data;
  // On s'attend maintenant à recevoir un tableau d'IDs
  const id_matieres: number[] = req.body.id_matieres || []; 

  const sqlProf = `INSERT INTO professeur(nomP, prenomP) VALUES(?,?)`;

  db.run(sqlProf, [nomP, prenomP], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    const id_professeur = this.lastID;

    // Si on a des matières, on les insère toutes
    if (id_matieres.length > 0) {
      const sqlMatiere = `INSERT INTO Professeur_matiere(id_professeur, id_matiere) VALUES(?,?)`;
      
      // On prépare l'insertion multiple
      const stmt = db.prepare(sqlMatiere);
      id_matieres.forEach((id_mat) => {
        stmt.run([id_professeur, id_mat]);
      });
      stmt.finalize();
    }

    res.json({
      message: "Professeur créé avec ses matières",
      id_professeur,
      nomP,
      prenomP,
      matieres_attribuees: id_matieres
    });
  });
};
*/

//UPDATE  (Modifier un professeur)
export const updateProfesseur = (req: Request, res: Response) => {
     const db = getDB();
  const id = Number(req.params.id);
    const result = ProfesseurSchema.safeParse(req.body)
  if (!result.success) return res.status(400).json(result.error);

      const {nomP, prenomP}: IProfesseur = result.data

const sql = `UPDATE professeur SET nomP=?, prenomP=? WHERE id_professeur=?`
       db.run(sql,[nomP,prenomP, id], function(err) {
        if(err) return res.status(500).json({message: err.message})

    res.json({
        message: "professeur mis à jour",
        id_professeur: id,
        nomP,
        prenomP,
    })
    })
}

//DELETE   (supprimer un professeur)
export const deleteProfesseur = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);

const sql = `DELETE FROM professeur WHERE id_professeur=?`
  db.run(sql, [id], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    res.json({ message: "professeur suprimée", id_classe: id });
  })
}

// GET Récupérer toutes les professeurs
export const getProfesseur = (req: Request, res: Response) => {
  const db = getDB();

  const sql = `
    SELECT 
      p.*,
      GROUP_CONCAT(DISTINCT m.id_matiere || ':' || m.nomM) as matieres_raw,
      GROUP_CONCAT(DISTINCT c.id_classe || ':' || c.libelle) as classes_raw
    FROM professeur p
    LEFT JOIN professeur_matiere pm ON p.id_professeur = pm.id_professeur
    LEFT JOIN matiere m ON pm.id_matiere = m.id_matiere
    LEFT JOIN Professeur_classe pc ON p.id_professeur = pc.id_professeur
    LEFT JOIN classe c ON pc.id_classe = c.id_classe
    GROUP BY p.id_professeur
  `;

  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });

    const formattedRows = rows.map((row: any) => ({
      id_professeur: row.id_professeur,
      nomP: row.nomP,
      prenomP: row.prenomP,
      
      // Reconstruction du tableau de matières
      matieres: row.matieres_raw 
        ? row.matieres_raw.split(',').map((item: string) => {
            const [id, nom] = item.split(':');
            return { id_matiere: parseInt(id), nomM: nom };
          })
        : [],

      // Reconstruction du tableau de classes (C'EST ÇA QUI MANQUE !)
      classes: row.classes_raw 
        ? row.classes_raw.split(',').map((item: string) => {
            const [id, libelle] = item.split(':');
            return { id_classe: parseInt(id), libelle: libelle };
          })
        : []
    }));

    res.json(formattedRows);
  });
};

//
export const getProfesseurById = (req: Request, res: Response) => {
  const db = getDB();
  const id = Number(req.params.id);

  const sql = `SELECT * FROM classe WHERE id_professeur=?`;

  db.get(sql, [id], (err, row) => {
    if (err) return res.status(500).json({ message: err.message });

    if (!row) return res.status(404).json({ message: "Professeur non trouvée" });

    res.json({ message: "Professeur trouvée", data: row });
  });
};

// Assigner une classe à un prof 
export const assignClasse = (req: Request, res: Response) => {
  const db = getDB();
  const { id_professeur, id_classes } = req.body;

  if (!id_professeur || !id_classes || !Array.isArray(id_classes)) {
    return res.status(400).json({ message: "Données invalides" });
  }

  // 1. On supprime d'abord les anciennes attributions pour ce prof
  const deleteSql = `DELETE FROM Professeur_classe WHERE id_professeur = ?`;
  
  db.run(deleteSql, [id_professeur], (err) => {
    if (err) return res.status(500).json({ message: err.message });

    // 2. On prépare l'insertion des nouvelles classes
    const insertSql = `INSERT INTO Professeur_classe(id_professeur, id_classe) VALUES(?,?)`;
    const stmt = db.prepare(insertSql);

    id_classes.forEach((id_classe: number) => {
      stmt.run([id_professeur, id_classe]);
    });

    stmt.finalize();
    res.json({ message: "Classes mises à jour avec succès", id_professeur });
  });
};

/*export const assignClasse = (req: Request, res: Response) => {
  const db = getDB();
  const { id_professeur, id_classe } = req.body;

  if (!id_professeur || !id_classe) {
    return res.status(400).json({ message: "ID professeur et ID classe requis" });
  }

  const sql = `INSERT INTO Professeur_classe(id_professeur, id_classe) VALUES(?,?)`;
  db.run(sql, [id_professeur, id_classe], (err) => {
    if (err) return res.status(500).json({ message: "Déjà assigné ou erreur DB" });
    res.json({ message: "Classe attribuée avec succès" });
  });
};*/


// Assigner plusieurs classe à un prof 
/*export const assignClasse= (req: Request, res: Response) => {
  const db = getDB();
  const { id_professeur, id_classes } = req.body;

  if (!id_professeur || !id_classes || !Array.isArray(id_classes)) {
    return res.status(400).json({
      message: "ID professeur et tableau de classes requis",
    });
  }

  const sql = `INSERT OR IGNORE INTO Professeur_classe(id_professeur, id_classe) VALUES(?,?)`;

  // On prépare la requête une seule fois
  const stmt = db.prepare(sql);

  try {
    id_classes.forEach((id_classe: number) => {
      stmt.run([id_professeur, id_classe], (err) => {
        if (err) {
          console.error(`Erreur pour la classe ${id_classe}:`, err.message);
        }
      });
    });

    // On finalise pour libérer la mémoire
    stmt.finalize();

    res.json({
      message: "Processus d'attribution terminé",
      id_professeur,
      classes_concernees: id_classes,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de l'attribution" });
  }
};*/