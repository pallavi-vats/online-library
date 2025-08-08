# React Online Library System

This project is a functional online library application built with React, created as part of a training assignment. It demonstrates key React concepts including component-based architecture, routing with React Router, and global state management with Redux Toolkit.

## Features

* **Home Page:** A landing page with a welcome message, a list of book categories, and a showcase of popular books.
* **Dynamic Routing:** Uses React Router to create distinct, shareable URLs for different pages and filtered content (e.g., `/books/fiction`).
* **Browse & Search:** A "Browse Books" page that allows users to filter books by category and search for books by title or author.
* **Book Details:** A dedicated page for each book displaying its title, author, description, and rating.
* **State Management with Redux:** A form to add new books to the library, with the book list managed globally by Redux Toolkit.
* **Form Validation:** Ensures that all required fields are filled out correctly before a new book can be added.
* **404 Page:** A user-friendly "Page Not Found" page for any undefined routes.

## How to Run This Project Locally

To get a local copy up and running, follow these simple steps.

### Prerequisites

You must have Node.js and npm (or a similar package manager) installed on your system.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <Your-GitHub-Repo-URL>
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd react-online-library
    ```
3.  **Install all required dependencies:**
    ```bash
    npm install
    ```
4.  **Start the development server:**
    ```bash
    npm run dev
    ```

The application will now be running on `http://localhost:5173`.