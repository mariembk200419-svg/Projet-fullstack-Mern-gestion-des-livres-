import { useState, useEffect } from 'react'
import './App.css'

// URL de votre backend
const API_URL = 'http://localhost:5000/api/books'

function App() {
  const [books, setBooks] = useState([])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [year, setYear] = useState('')
  const [editingBook, setEditingBook] = useState(null)
  const [loading, setLoading] = useState(false) // indique si l'action est en cours et permet de changer sa valeur
  const [sortBy, setSortBy] = useState('title');
  const [sortOrder, setSortOrder] = useState('asc');// pour l'organisation
  const [filterAuthor, setFilterAuthor] = useState('');
  const [filterYear, setFilterYear] = useState('');

  // Charger les livres au démarrage
  useEffect(() => { //gerer les effets de bord après le rendu 
    fetchBooks()
  }, [])

  // Récupérer tous les livres
  const fetchBooks = async () => {
    try {
      setLoading(true)
      const response = await fetch(API_URL)//envoie une requête HTTP au serveur pour récupérer les données 
      const data = await response.json() //réponse brute de la requête  transformé en json
      setBooks(data) //update l'affichage avec les books récupéré 
    } catch (error) {
      console.error('Erreur lors du chargement:', error)
      alert('Erreur de connexion au serveur')
    } finally {
      setLoading(false) //chargement terminé 
    }
  }

  // Ajouter un livre
  const addBook = async (e) => {
    e.preventDefault()//empêche le chargement de la page par defaut 
    if (!title || !author || !year) {
      alert('Veuillez remplir tous les champs')
      return
    }

    try {
      //envoie la requête HTTP pour ajouter un livre 
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, author, year: parseInt(year) }),
      })
      //la requête a réussi 
      if (response.ok) {
        const newBook = await response.json()
        //mettre a jour book pour inclure le livre 
        setBooks([...books, newBook])//copie tous les livres et ajoute le nouveau livre dans la fin du tableau 
        //réinitialise les champs après l'ajout 
        setTitle('')
        setAuthor('')
        setYear('')
        alert('Livre ajouté avec succès!')
      }
    } catch (error) {
      console.error('Erreur:', error)
      alert('Erreur lors de l\'ajout du livre')
    }
  }

  // Modifier un livre
  const updateBook = async (e) => {
    e.preventDefault()
    if (!title || !author || !year) {
      alert('Veuillez remplir tous les champs')
      return
    }

    try {
      const response = await fetch(`${API_URL}/${editingBook._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        //envoie les nouvelles valeurs du livre 
        body: JSON.stringify({ 
          title, 
          author, 
          year: parseInt(year) 
        }),
      })

      if (response.ok) {
        const updatedBook = await response.json()

        //mettre a jour le state de books 
        setBooks(books.map(book => //parcourt tous les livres 
          book._id === editingBook._id ? updatedBook : book
        ))
        cancelEdit()
        alert('Livre modifié avec succès!')
      }
    } catch (error) {
      console.error('Erreur:', error)
      alert('Erreur lors de la modification du livre')
    }
  }

  // Supprimer un livre
  const deleteBook = async (id) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        //creer un nouveau tableau sans le livre à supprimer et mettre a jour le state avec ce nouveau tableau 
        setBooks(books.filter(book => book._id !== id))
        alert('Livre supprimé avec succès!')
      }
    } catch (error) {
      console.error('Erreur:', error)
      alert('Erreur lors de la suppression du livre')
    }
  }

  // Commencer l'édition:pré-remplir le formulaire avec les données d'un livre pour pouvoir le modifier 
  const startEdit = (book) => {
    setEditingBook(book)
    setTitle(book.title)
    setAuthor(book.author)
    setYear(book.year.toString())
  }

  // Annuler l'édition:vide le formulaire peut être pour ajouter ou éditer
  const cancelEdit = () => {
    setEditingBook(null)
    setTitle('')
    setAuthor('')
    setYear('')
  }

  // Fonctions de tri et filtre
  const getFilteredAndSortedBooks = () => {
    let filteredBooks = books;

    if (filterAuthor) {
      filteredBooks = filteredBooks.filter(book =>
        book.author.toLowerCase().includes(filterAuthor.toLowerCase())
      );
    }

    if (filterYear) {
      filteredBooks = filteredBooks.filter(book =>
        book.year.toString().includes(filterYear)
      );
    }
    // prend le tableau a trier et compare deux par deux 
    filteredBooks = [...filteredBooks].sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === 'year') {
        aValue = parseInt(aValue);
        bValue = parseInt(bValue);
      } else {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filteredBooks;
  };

  const filteredBooks = getFilteredAndSortedBooks();

 return (
  <div className="container">
    <h1>📚 Book Manager</h1>
    {/*on divise l'interface en deux colonnes une bloc a gauche formulaire + liste  et une bloc a droite tri et filtre */}
    {/* Ligne avec formulaire + liste ET contrôles côte à côte */}
    <div className="main-row">
      {/* Bloc gauche : Formulaire + Liste des livres */}
      <div className="form-list-section">
        {/* Formulaire d'ajout/modification */}
        <div className="card form-section">
          {editingBook ? (
            // Mode édition - Interface spéciale
            <div className="edit-mode">
              <h2>✏️ Modifier le livre</h2>
              <form onSubmit={updateBook} className="book-form compact-form">
                <input 
                  type="text" 
                  placeholder="Titre du livre" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="form-input"
                />
                <input 
                  type="text" 
                  placeholder="Auteur" 
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="form-input"
                />
                <input 
                  type="number" 
                  placeholder="Année" 
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="form-input"
                />
                <div className="form-actions compact-actions">
                  <button type="submit" className="btn-primary">
                    💾 Sauvegarder
                  </button>
                  <button type="button" onClick={cancelEdit} className="btn-cancel">
                    ❌ Annuler
                  </button>
                </div>
              </form>
            </div>
          ) : (
            // Mode ajout normal
            <div>
              <h2>➕ Ajouter un nouveau livre</h2>
              <form onSubmit={addBook} className="book-form">
                <input 
                  type="text" 
                  placeholder="Titre du livre" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="form-input"
                />
                <input 
                  type="text" 
                  placeholder="Auteur" 
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="form-input"
                />
                <input 
                  type="number" 
                  placeholder="Année" 
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="form-input"
                />
                <div className="form-actions">
                  <button type="submit" className="btn-primary">
                    📚 Ajouter le livre
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Liste des livres dans le même bloc */}
        <div className="card list-section">
          <h2>📖 Liste des livres ({books.length})</h2>
          
          {loading ? (
            <div className="loading">Chargement...</div>
          ) : (
            <div className="book-list">
              {filteredBooks.length === 0 ? (
                <p className="empty-state">Aucun livre dans la bibliothèque</p>
              ) : (
                filteredBooks.map(book => (
                  <div key={book._id} className="book-item">
                    <div className="book-info">
                      <span className="book-title">"{book.title}"</span>
                      <span className="book-author">par {book.author}</span>
                      <span className="book-year">({book.year})</span>
                    </div>
                    <div className="actions">
                      <button 
                        className="btn-edit"
                        onClick={() => startEdit(book)}
                      >
                        <span>✏️</span> Modifier
                      </button>
                      <button 
                        className="btn-delete"
                        onClick={() => deleteBook(book._id)}
                      >
                        <span>🗑️</span> Supprimer
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bloc droit : Contrôles de tri et filtre */}
      <div className="card controls-card">
        <h2>🎛️ Contrôles avancés</h2>
        
        <div className="controls-grid">
          <div className="control-group">
            <label>Trier par :</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="control-select"
            >
              <option value="title">Titre</option>
              <option value="author">Auteur</option>
              <option value="year">Année</option>
            </select>
            
            <select 
              value={sortOrder} 
              onChange={(e) => setSortOrder(e.target.value)}
              className="control-select"
            >
              <option value="asc">Croissant (A-Z)</option>
              <option value="desc">Décroissant (Z-A)</option>
            </select>
          </div>

          <div className="control-group">
            <label>Filtrer par auteur :</label>
            <input
              type="text"
              placeholder="Rechercher un auteur..."
              value={filterAuthor}
              onChange={(e) => setFilterAuthor(e.target.value)}
              className="control-input"
            />
          </div>

          <div className="control-group">
            <label>Filtrer par année :</label>
            <input
              type="number"
              placeholder="Ex: 2020"
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
              className="control-input"
            />
          </div>

          <div className="control-group">
            <label>Actions :</label>
            <div className="control-actions">
              <button 
                onClick={() => {
                  setFilterAuthor('');
                  setFilterYear('');
                }}
                className="btn-reset"
              >
                🔄 Réinitialiser filtres
              </button>
              
              <button 
                onClick={() => {
                  setSortBy('title');
                  setSortOrder('asc');
                }}
                className="btn-reset"
              >
                📊 Réinitialiser tri
              </button>
            </div>
          </div>
        </div>

        <div className="results-info">
          <span className="results-count">
            {filteredBooks.length} livre(s) trouvé(s)
            {filteredBooks.length !== books.length && ` (sur ${books.length} au total)`}
          </span>
          
          {(filterAuthor || filterYear) && (
            <span className="active-filters">
              Filtres actifs: 
              {filterAuthor && ` Auteur: "${filterAuthor}"`}
              {filterYear && ` Année: "${filterYear}"`}
            </span>
          )}
        </div>
      </div>
    </div>
  </div>
)
}

export default App