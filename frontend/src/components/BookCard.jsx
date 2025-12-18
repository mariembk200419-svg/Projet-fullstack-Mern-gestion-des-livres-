export default function BookCard({ book, onDelete, onEdit }) {
  return (
    <div style={{ background: "#fff", padding: "10px", margin: "10px 0", borderRadius: "5px", boxShadow: "0 0 5px rgba(0,0,0,0.1)" }}>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>{book.year}</p>
      <p>{book.description}</p>
      <button onClick={() => onEdit(book)}>Edit</button>
      <button onClick={() => onDelete(book._id)}>Delete</button>
    </div>
  );
}
