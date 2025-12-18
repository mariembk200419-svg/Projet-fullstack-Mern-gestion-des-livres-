export const API_URL = "http://localhost:5000/api/books";

export const fetchBooks = async () => {
  const res = await fetch(API_URL);
  return await res.json(); // retourne une réponse JSON 
};

export const createBook = async (book) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),//transforme book en chaine 
  });
  return await res.json();
};

export const updateBook = async (id, book) => {
  const res = await fetch(`${API_URL}/${id}`, {// on cible un livre par son id 
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
  return await res.json();
};

export const deleteBook = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return await res.json();
};
