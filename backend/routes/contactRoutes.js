import express from "express";
import { createContact } from "../controllers/contactController.js";

const router = express.Router();

router.post("/contact", createContact);

// ✅ IMPORTANT LINE
export default router;