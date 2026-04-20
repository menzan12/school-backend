import { Router } from "express";
import { validate } from "../middleware/validate";
import { ClasseSchema } from "../zode";
import { createClasse, deleteClasse, getClasseById, getClasses, updateClasse } from "../controller/classeController";

const router = Router(); 

router.post("/classes", validate(ClasseSchema), createClasse); 

router.put("/classes/:id", validate(ClasseSchema), updateClasse);

router.delete("/classes/:id", deleteClasse);

router.get("/classes",getClasses);

router.get("/classes/:id", getClasseById);

export default router;