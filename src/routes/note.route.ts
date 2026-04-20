import { Router } from "express";
import { validate } from "../middleware/validate";
import { NoteSchema } from "../zode";
import { 
  createNote, 
  deleteNote, 
  getNotesByEtudiant, 
  getNotesByClasseMatiere, 
  updateNote 
} from "../controller/noteController";

const router = Router(); 

// --- ROUTES DES NOTES ---

// CREATE : Créer une note ou des notes (Bulk)
// Note: Si tu envoies un tableau, assure-toi que ton middleware 'validate' supporte les arrays, 
// sinon utilise-le uniquement pour les objets simples.
router.post("/notes", createNote); 

// UPDATE : Modifier une note via son ID
router.put("/notes/:id", validate(NoteSchema), updateNote);

// DELETE : Supprimer une note via son ID
router.delete("/notes/:id", deleteNote);

// GET : Récupérer toutes les notes d'un étudiant (pour son bulletin)
router.get("/notes/etudiant/:idEtudiant", getNotesByEtudiant);

// GET : Recherche filtrée (par classe, matière et semestre)
router.get("/notes/recherche", getNotesByClasseMatiere);

export default router;