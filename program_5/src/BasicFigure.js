import React from 'react';
import './BasicFigure.css';

function BasicFigure({ imageUrl, caption, onRemove }) {
  return (
    <div className="figure-card">
      <img src={imageUrl} alt={caption} className="figure-image" />
      <p className="figure-caption">{caption}</p>
      <button onClick={onRemove} className="remove-btn">Remove</button>
    </div>
  );
}
export default BasicFigure;
