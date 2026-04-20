import { Router } from "express";
import { validate } from "../middleware/validate";
import { MatiereSchema } from "../zode";
import { createMatiere, deleteMatiere, getMatiereById, getMatieres, updateMatiere } from "../controller/matiereController";


const router = Router(); 

router.post("/matieres", validate(MatiereSchema), createMatiere); 

router.put("/matieres/:id", validate(MatiereSchema), updateMatiere);

router.delete("/matieres/:id", deleteMatiere);

router.get("/matieres",getMatieres);

router.get("/matieres/:id", getMatiereById);

export default router;