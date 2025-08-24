import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import RecipeList from './components/RecipeList';
import './App.css';

const App = () => {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);

  const YOUR_APP_ID = '9d468a34';
  const YOUR_APP_KEY = '7813a876081e543ab5612aea5ad2fa6a';

  // Function to fetch recipes
  const searchRecipes = async (searchQuery) => {
    const url = `https://api.edamam.com/api/recipes/v2?type=public&q=${searchQuery}&app_id=${YOUR_APP_ID}&app_key=${YOUR_APP_KEY}`;
    try {
      const result = await axios.get(url);
      setRecipes(result.data.hits.map(hit => hit.recipe));
    } catch (error) {
      console.error("Error fetching the recipes", error);
    }
  };

  // Default recipes on page load
  useEffect(() => {
    searchRecipes("Diet");    
  }, []);

  // Handle user search
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      searchRecipes(query);
    }
  };

  return (
    <div className="App">
      <Navbar
        query={query}
        setQuery={setQuery}
        handleSubmit={handleSubmit}
      />
      <RecipeList recipes={recipes} />
    </div>
  );
};

export default App;
