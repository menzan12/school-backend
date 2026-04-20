import { Router } from "express";
import { validate } from "../middleware/validate";
import { ProfesseurSchema } from "../zode";
import { assignClasse, createProfesseur, deleteProfesseur, getProfesseur, getProfesseurById, updateProfesseur } from "../controller/professeurController";

const router = Router();

router.post("/professeurs", validate(ProfesseurSchema), createProfesseur); 

router.post("/professeurs/assign-classe", assignClasse)

router.put("/professeurs/:id", validate(ProfesseurSchema), updateProfesseur);

router.delete("/professeurs/:id", deleteProfesseur);

router.get("/professeurs",getProfesseur);

router.get("/professeurs/:id", getProfesseurById)

export default router