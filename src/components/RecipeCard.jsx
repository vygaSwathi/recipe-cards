import React from 'react';

export default function RecipeCard({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients,
  dietaryTags
}) {
  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Easy': return 'green';
      case 'Medium': return 'orange';
      case 'Hard': return 'red';
      default: return 'black';
    }
  };

  // Optional click handler — just logs which card was clicked
  const handleClick = () => {
    console.log(`You clicked on: ${name}`);
  };

  return (
    <div
      className="recipe-card"
      onClick={handleClick}
      style={{
        border: '1px solid #ddd',
        borderRadius: '12px',
        padding: '16px',
        width: '100%',
        maxWidth: '300px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        backgroundColor: 'white',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'pointer', // 👈 makes the mouse turn into a hand
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
      }}
    >
      <img
        src={image}
        alt={name}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '8px',
        }}
      />

      <h2 style={{ margin: '10px 0 4px' }}>{name}</h2>
      <p style={{ margin: '4px 0' }}>
        <strong>Cooking Time:</strong> {cookingTime} mins
      </p>
      <p
        style={{
          color: getDifficultyColor(difficulty),
          fontWeight: 'bold',
          margin: '4px 0',
        }}
      >
        Difficulty: {difficulty}
      </p>
      <p style={{ marginTop: '6px' }}>{description}</p>

      {ingredients && ingredients.length > 0 && (
        <div style={{ marginTop: '8px' }}>
          <strong>Ingredients:</strong>
          <ul style={{ margin: '4px 0 0 16px' }}>
            {ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {dietaryTags && dietaryTags.length > 0 && (
        <div style={{ marginTop: '8px' }}>
          {dietaryTags.map((tag, index) => (
            <span
              key={index}
              style={{
                display: 'inline-block',
                backgroundColor: '#f3f3f3',
                padding: '4px 8px',
                borderRadius: '6px',
                marginRight: '6px',
                fontSize: '12px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
