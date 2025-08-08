import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function BrowseBooksPage() {
  const { category } = useParams();
  const [searchQuery, setSearchQuery] = useState('');

  const books = useSelector((state) => state.books.items);

  const categoryBooks = category
    ? books.filter(book => book.category.toLowerCase() === category.toLowerCase())
    : books;

  const filteredBooks = categoryBooks.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const displayCategory = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'All Books';

  return (
    // This is the main opening div
    <div className="browse-page">
      <header className="browse-header">
        <h1>{displayCategory}</h1>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by title or author..."
            className="search-bar"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>
      
      {/* This div holds the grid of books */}
      <div className="books-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map(book => (
            <div key={book.id} className="book-card">
              <h3>{book.title}</h3>
              <p>by {book.author}</p>
              <p className="book-category-tag">{book.category}</p>
              <Link to={`/book/${book.id}`} className="details-link">View Details</Link>
            </div>
          ))
        ) : (
          <p className="no-books-found">No books found. Try a different search!</p>
        )}
      </div> {/* This is the closing tag for "books-grid" */}

    </div> // This is the closing tag for "browse-page"
  );
}

export default BrowseBooksPage;