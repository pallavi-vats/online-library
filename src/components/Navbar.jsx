import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-logo">
        OnlineLibrary
      </NavLink>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/books" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Browse Books
          </NavLink>
        </li>
        <li>
          <NavLink to="/add-book" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Add Book
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;