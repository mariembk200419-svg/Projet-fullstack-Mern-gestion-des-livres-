import { useEffect, useState } from "react";
import { fetchBooks, deleteBook } from "../api";
import BookCard from "../components/BookCard";

export default function Home() {
  const [books, setBooks] = useState([]);

  const loadBooks = () => fetchBooks().then(setBooks);

  useEffect(() => { loadBooks(); }, []);

  const handleDelete = async (id) => {
    await deleteBook(id);
    loadBooks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Books List</h1>
      {books.length === 0 ? <p>No books found</p> :
        books.map(book => (
          <BookCard key={book._id} book={book} onDelete={handleDelete} />
        ))
      }
    </div>
  );
}
