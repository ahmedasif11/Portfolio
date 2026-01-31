import { Router } from "express";
import { handleContact } from "../controllers/contact.controller";

const router = Router();

router.post("/", handleContact);

export const contactRoutes = router;
