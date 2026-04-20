import { z } from "zod";

// --- CLASSE ---
export const ClasseSchema = z.object({
  id_classe: z.number().int().optional(), // auto-incrémenté
  libelle: z.string().min(1, "Le libellé est requis"),
  capacite_max: z.number().int().min(1, "La capacité doit être d'au moins 1")
});

export type IClasse = z.infer<typeof ClasseSchema>;


// --- MATIERE ---
export const MatiereSchema = z.object({
  id_matiere: z.number().int().optional(),
  nomM: z.string().min(1, "Le nom de la matière est requis"),
  coefficientM: z.number().int().min(1, "Le coefficient est requis")
});

export type IMatiere = z.infer<typeof MatiereSchema>;


// --- PROFESSEUR ---
export const ProfesseurSchema = z.object({
  id_professeur: z.number().int().optional(),
  nomP: z.string().min(1, "Le nom est requis"),
  prenomP: z.string().min(1, "Le prénom est requis"),
  matieres: z.array(MatiereSchema).optional(),
  classes: z.array(ClasseSchema).optional()
});

export type IProfesseur = z.infer<typeof ProfesseurSchema>;


// --- ETUDIANT ---
export const EtudiantSchema = z.object({
  id_etudiant: z.number().int().optional(),
  nomE: z.string().min(1, "Le nom est requis"),
  prenomE: z.string().min(1, "Le prénom est requis"),
  genreE: z.enum(["M", "F"]), // Masculin ou Féminin
  date_naissance: z.string().refine((d) => !isNaN(Date.parse(d)), {
    message: "date_naissance doit être une date valide"
  }),
  id_classe: z.number().int()
});

export type IEtudiant = z.infer<typeof EtudiantSchema>;


// --- NOTE ---
export const NoteSchema = z.object({
  id_note: z.number().int().optional(),
  note: z.number().min(0, "Note min 0").max(20, "Note max 20"),
  date_compo: z.string().refine((d) => !isNaN(Date.parse(d)), {
    message: "date_compo doit être une date valide"
  }),
  coefficientN: z.number().int().min(1),
  semestre: z.enum(["1", "2", "3"]),
  id_etudiant: z.number().int(),
  id_matiere: z.number().int()
});

export type INote = z.infer<typeof NoteSchema>;


// --- TABLES DE JONCTION (Relations) ---

// Relation Professeur <-> Matiere
export const ProfesseurMatiereSchema = z.object({
  id_professeur: z.number().int(),
  id_matiere: z.number().int()
});

export type IProfesseurMatiere = z.infer<typeof ProfesseurMatiereSchema>;

// Relation Professeur <-> Classe
export const ProfesseurClasseSchema = z.object({
  id_classe: z.number().int(),
  id_professeur: z.number().int()
});

export type IProfesseurClasse = z.infer<typeof ProfesseurClasseSchema>;

/*// classe
export const ClasseSchema = z.object({
  id_classe: z.number().int().optional(), // auto-incrémenté
  libelle: z.string().min(1),
  capacite_max: z.number().int().min(1)
});

export type IClasse = z.infer<typeof ClasseSchema>;

//  etudiant
export const EtudiantSchema = z.object({
  id_etudiant: z.number().int().optional(),
  nomE: z.string().min(1),
  prenomE: z.string().min(1),
  genreE: z.enum(["M", "F"]), // Masculin ou Féminin
  date_naissance: z.string().refine((d) => !isNaN(Date.parse(d)), {
    message: "date_naissance doit être une date valide"
  }),
  id_classe: z.number().int()
});

export type IEtudiant = z.infer<typeof EtudiantSchema>;


//  professeur
export const ProfesseurSchema = z.object({
  id_professeur: z.number().int().optional(),
  nomP: z.string().min(1),
  prenomP: z.string().min(1)
});

export type IProfesseur = z.infer<typeof ProfesseurSchema>;


//  matiere
export const MatiereSchema = z.object({
  id_matiere: z.number().int().optional(),
  nomM: z.string().min(1),
  coefficientM: z.number().int().min(1)
});

export type IMatiere = z.infer<typeof MatiereSchema>;


// note
export const NoteSchema = z.object({
  id_note: z.number().int().optional(),
  note: z.number().min(0).max(20),
  date_compo: z.string().refine((d) => !isNaN(Date.parse(d)), {
    message: "date_compo doit être une date valide"
  }),
  coefficientN: z.number().int().min(1),
  id_etudiant: z.number().int(),
  id_matiere: z.number().int()
});

// Type TypeScript
export type INote = z.infer<typeof NoteSchema>;

// schema Professeur_matiere
export const ProfesseurMatiereSchema = z.object({
  id_professeur: z.number().int(),
  id_matiere: z.number().int()
});

// Type Professeur_matiere
export type IProfesseurMatiere = z.infer<typeof ProfesseurMatiereSchema>;

// schema Professeur_classe
export const ProfesseurClasseSchema = z.object({
  id_classe: z.number().int(),
  id_professeur: z.number().int()
});


// Type Professeur_classe
export type IProfesseurClasse = z.infer<typeof ProfesseurClasseSchema>;*/