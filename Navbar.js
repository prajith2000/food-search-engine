import React from 'react';
import './Navbar.css';
import img from './images/img.png'; // Ensure you have the logo image in your project folder

const Navbar = ({ query, setQuery, handleSubmit }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img src={img} alt="logo" className="logo" />
        <h1 className="navbar-title">Food Recipe Search Engine</h1>
      </div>
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Search for a recipe"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">Search</button>
      </form>
    </nav>
  );
};

export default Navbar;
