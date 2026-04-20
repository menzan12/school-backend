import { Router } from "express";
import { validate } from "../middleware/validate";
import { EtudiantSchema } from "../zode";
import { createEtudiant, deleteEtudiant, getEtudiantById, getEtudiants, updateEtudiant } from "../controller/etudiantController";


const router = Router();

// CREATE
router.post("/etudiants", validate(EtudiantSchema), createEtudiant);

// UPDATE
router.put("/etudiants/:id", validate(EtudiantSchema), updateEtudiant);

// DELETE
router.delete("/etudiants/:id", deleteEtudiant);

// GET ALL
router.get("/etudiants", getEtudiants);

// GET BY ID
router.get("/etudiants/:id", getEtudiantById);

export default router;