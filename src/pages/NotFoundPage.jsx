import React from 'react';
import { Link } from 'react-router-dom';


function NotFoundPage() {
  return (
    <div className="not-found-page">
      <h1 className="error-code">404</h1>
      <h2 className="error-message">Oops! Page Not Found.</h2>
      <p className="error-description">
        Sorry, the page you are looking for does not exist. It might have been moved or deleted.
      </p>
      <Link to="/" className="home-link-btn">
        Go Back to Home
      </Link>
    </div>
  );
}

export default NotFoundPage;