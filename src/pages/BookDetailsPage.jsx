import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux'; // Make sure this is imported

function BookDetailsPage() {
  // 1. Get the book ID from the URL (e.g., "1", "2", etc.)
  const { id } = useParams();
  const navigate = useNavigate();

  // 2. Get the ENTIRE list of books from our Redux store
  const books = useSelector((state) => state.books.items);

  // 3. Find the specific book from the list using its ID
  // We MUST use parseInt() because the id from the URL is a string,
  // but the book.id in our data is a number.
  const book = books.find(b => b.id === parseInt(id));

  // 4. If no book is found (e.g., bad URL), show a helpful message
  if (!book) {
    return (
      <div className="book-details-page not-found">
        <h2>Book not found!</h2>
        <Link to="/books">Back to Browse</Link>
      </div>
    );
  }

  // This function lets the user go back to the previous page
  const goBack = () => navigate(-1);

  return (
    <div className="book-details-page">
      <button onClick={goBack} className="back-button">
        &larr; Back
      </button>
      <div className="details-content">
        <h1 className="book-title">{book.title}</h1>
        <h3 className="book-author">by {book.author}</h3>
        <p className="book-rating">Rating: {book.rating} / 5</p>
        <p className="book-category">Category: <Link to={`/books/${book.category.toLowerCase()}`}>{book.category}</Link></p>
        <p className="book-description">{book.description}</p>
      </div>
    </div>
  );
}

export default BookDetailsPage;