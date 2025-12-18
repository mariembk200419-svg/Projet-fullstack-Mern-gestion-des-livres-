import express from "express";
import { getBooks, createBook, updateBook, deleteBook } from "../controllers/booksController.js";
//Définit les endpoints de l'API et les associe aux fonctions du contrôleur.
const router = express.Router();
router.get("/", getBooks);
router.post("/", createBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

export default router;
