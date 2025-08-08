import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addBook } from '../redux/booksSlice';
import { categories } from '../data';

function AddBookPage() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 1. This function checks if the required fields are filled out.
  const validateForm = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required.';
    if (!author.trim()) newErrors.author = 'Author is required.';
    if (!description.trim()) newErrors.description = 'Description is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 2. This function runs when you click the "Add Book" button.
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from reloading

    // If validation fails, stop the function here.
    if (!validateForm()) {
      console.log('Validation failed');
      return;
    }

    // 3. Create the new book object
    const newBook = {
      id: Date.now(), // Use a timestamp for a simple unique ID
      title,
      author,
      category,
      rating: 0,
      isPopular: false,
      description,
    };

    // This is a great place to debug. Let's log the new book.
    console.log('Form Submitted. New Book:', newBook);

    // 4. Dispatch the addBook action to the Redux store
    dispatch(addBook(newBook));

    // 5. Redirect the user to the browse page to see the new book
    navigate('/books');
  };

  return (
    <div className="add-book-page">
      <h2>Add a New Book to the Library</h2>
      <form onSubmit={handleSubmit} className="add-book-form" noValidate>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          {errors.author && <span className="error-text">{errors.author}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
          {errors.description && <span className="error-text">{errors.description}</span>}
        </div>
        <button type="submit" className="submit-btn">Add Book</button>
      </form>
    </div>
  );
}

export default AddBookPage;