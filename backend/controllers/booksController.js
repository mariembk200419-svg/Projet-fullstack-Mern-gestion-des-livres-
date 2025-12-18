import Book from "../models/Book.js";
// ce fichier Contient la logique métier pour gérer les opérations CRUD  
export const getBooks = async (req, res) => {
  try { const books = await Book.find(); res.json(books); } 
  catch (err) { res.status(500).json({ message: err.message }); }
};
//500 erreur côté serveur 
export const createBook = async (req, res) => {
  try { const book = new Book(req.body); const newBook = await book.save(); res.status(201).json(newBook); } 
  catch (err) { res.status(400).json({ message: err.message }); }
};
// 400 erreur côté client et 201 : success de creation d'une nouvelle ressource 
export const updateBook = async (req, res) => {
  try { const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(updatedBook); } 
  catch (err) { res.status(400).json({ message: err.message }); }
};

export const deleteBook = async (req, res) => {
  try { await Book.findByIdAndDelete(req.params.id); res.json({ message: "Book deleted" }); } 
  catch (err) { res.status(500).json({ message: err.message }); }
};
