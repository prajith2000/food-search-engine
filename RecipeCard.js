import React from 'react';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  return (
    <div className="recipe-card">
      <h2>{recipe.label}</h2>
      {/* Wrap the image inside a div for custom styling */}
      <div className="image-container">
        <img src={recipe.image} alt={recipe.label} />
      </div>
      <p><strong>Calories:</strong> {Math.round(recipe.calories)} kcal</p>
      <p><strong>Ingredients:</strong></p>
      <ul>
        {recipe.ingredientLines.map((ingredient, idx) => (
          <li key={idx}>{ingredient}</li>
        ))}
      </ul>
      <p><strong>Instructions:</strong></p>
      <a href={recipe.url} target="_blank" rel="noopener noreferrer">
        View Recipe Instructions
      </a>
    </div>
  );
};

export default RecipeCard;
