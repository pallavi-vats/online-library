import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { categories } from '../data';

function HomePage() {
  const books = useSelector((state) => state.books.items);
  const popularBooks = books.filter(book => book.isPopular);

  return (
    <div className="home-page">
      <header className="welcome-header">
        <h1>Welcome to the Online Library!</h1>
        <p>Explore worlds of knowledge and adventure.</p>
      </header>

      <section className="categories-section">
        <h2>Book Categories</h2>
        <div className="categories-list">
          {categories.map(category => (
            <Link key={category} to={`/books/${category.toLowerCase()}`} className="category-tag">
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="popular-books-section">
        <h2>Popular Books</h2>
        <div className="books-grid">
          {popularBooks.map(book => (
            <div key={book.id} className="book-card">
              <h3>{book.title}</h3>
              <p>by {book.author}</p>
              <Link to={`/book/${book.id}`} className="details-link">View Details</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;