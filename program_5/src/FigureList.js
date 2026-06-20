import React, { useState } from 'react';
import BasicFigure from './BasicFigure';
import './FigureList.css';

function FigureList() {
  const [figures, setFigures] = useState([
    { id: 1, imageUrl: 'https://via.placeholder.com/150', caption: 'Image 1' },
    { id: 2, imageUrl: 'https://via.placeholder.com/150', caption: 'Image 2' },
  ]);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newCaption, setNewCaption] = useState('');

  const addFigure = () => {
    if (newImageUrl && newCaption) {
      const newFigure = { id: Date.now(), imageUrl: newImageUrl, caption: newCaption };
      setFigures([...figures, newFigure]);
      setNewImageUrl('');
      setNewCaption('');
    }
  };

  const removeFigure = (id) => {
    setFigures(figures.filter((figure) => figure.id !== id));
  };

  return (
    <div className="gallery-container">
      <h2>Image Gallery</h2>
      <div className="input-container">
        <input
          type="text"
          placeholder="Image URL"
          value={newImageUrl}
          onChange={(e) => setNewImageUrl(e.target.value)}
        />
        <input
          type="text"
          placeholder="Caption"
          value={newCaption}
          onChange={(e) => setNewCaption(e.target.value)}
        />
        <button onClick={addFigure}>Add Image</button>
      </div>
      <div className="figure-grid">
        {figures.map((figure) => (
          <BasicFigure
            key={figure.id}
            imageUrl={figure.imageUrl}
            caption={figure.caption}
            onRemove={() => removeFigure(figure.id)}
          />
        ))}
      </div>
    </div>
  );
}
export default FigureList;
