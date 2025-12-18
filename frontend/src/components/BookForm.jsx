import React, { useEffect, useState } from 'react'


export default function BookForm({ onCreate, onUpdate, editing }) {
    const [form, setForm] = useState({ title: '', author: '', description: '', year: '', pages: '' })


    useEffect(() => {
        if (editing) setForm(editing)
    }, [editing])


    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })


    const submit = e => {
        e.preventDefault() // empêche le rechargement de la page au submit 
        //préparer les données à envoyer au backend 
        const payload = { ...form, year: Number(form.year) || undefined, pages: Number(form.pages) || undefined }
        if (editing && editing._id) onUpdate(editing._id, payload)//update 
        else onCreate(payload)//sinon création 
        setForm({ title: '', author: '', description: '', year: '', pages: '' })
    }
    return (
        <form onSubmit={submit} style={{ marginBottom: 20 }}>
            <input name="title" value={form.title} onChange={onChange} placeholder="Title" required />
            <input name="author" value={form.author} onChange={onChange} placeholder="Author" required />
            <input name="year" value={form.year} onChange={onChange} placeholder="Year" />
            <input name="pages" value={form.pages} onChange={onChange} placeholder="Pages" />
            <textarea name="description" value={form.description} onChange={onChange} placeholder="Description" />
            <button type="submit">{editing ? 'Update' : 'Create'}</button>
        </form>
    )
}