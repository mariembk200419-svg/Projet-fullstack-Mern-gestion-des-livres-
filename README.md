Projet Gestion de Livres

Description
Cette application permet de gérer une liste de livres avec les fonctionnalités suivantes :
- Ajouter un livre
- Modifier un livre
- Supprimer un livre
- Lister et trier les livres
- Filtrer par auteur et année

Frontend : React
Backend : Node.js + Express
Base de données : MongoDB

Structure du projet

mon-projet/
│── backend/          Serveur Node.js + API
│   ├── controllers/  Logique des opérations CRUD
│   ├── models/       Modèles de données (ex: Book.js)
│   ├── routes/       Routes API
│   ├── .env          Variables d'environnement
│   ├── package.json
│   └── server.js
│
│── frontend/         Application React
│   ├── src/
│   │   ├── components/  Composants React
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   └── ...
│
└── README.md

Base de données (MongoDB)

Collection : books

Champ   | Type      | Description
_id     | ObjectId  | Identifiant unique MongoDB
title   | String    | Titre du livre
author  | String    | Auteur du livre
year    | Number    | Année de publication

API Endpoints

Méthode | URL          | Description
GET     | /books       | Récupérer tous les livres
POST    | /books       | Ajouter un livre
PUT     | /books/:id   | Modifier un livre
DELETE  | /books/:id   | Supprimer un livre

Installation

Backend
cd backend
npm install
npm start

Frontend
cd frontend
npm install
npm start

Fonctionnalités React

useState : gérer les états des livres, formulaire, filtres, tri, etc.
useEffect : récupérer les livres dès le chargement du composant
fetch : communiquer avec le backend pour les opérations CRUD
loading : afficher un spinner ou message lors des requêtes

