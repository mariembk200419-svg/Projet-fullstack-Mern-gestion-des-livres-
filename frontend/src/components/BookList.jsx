import React from 'react'
import BookCard from './BookCard'


export default function BookList({ books, onEdit, onDelete }) {
    if (!books.length) return <p>No books yet</p>
    return (
        <div>
            {books.map(b => <BookCard key={b._id} book={b} onEdit={() => onEdit(b)} onDelete={() => onDelete(b._id)} />)}
        </div>
    )
}