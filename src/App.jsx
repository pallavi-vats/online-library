import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Component and Page Imports
import Navbar from './components/Navbar.jsx';
import HomePage from './pages/HomePage.jsx';
import BrowseBooksPage from './pages/BrowseBooksPage.jsx';
import BookDetailsPage from './pages/BookDetailsPage.jsx';
import AddBookPage from './pages/AddBookPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Import the ONE stylesheet for the whole app
import './App.css';

function App() {
  return (
    <div>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books" element={<BrowseBooksPage />} />
          <Route path="/books/:category" element={<BrowseBooksPage />} />
          <Route path="/book/:id" element={<BookDetailsPage />} />
          <Route path="/add-book" element={<AddBookPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;