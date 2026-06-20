import React, { useState } from 'react';
import './ProfileCard.css';

const ProfileCard = ({ name, bio, image, initialBgColor }) => {
  const [bgColor, setBgColor] = useState(initialBgColor);

  const handleMouseEnter = () => setBgColor('#f0f0f0');
  const handleMouseLeave = () => setBgColor(initialBgColor);

  return (
    <div className="profile-card" style={{ backgroundColor: bgColor }} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <img src={image} alt={name} className="profile-image" />
      <h2 className="profile-name">{name}</h2>
      <p className="profile-bio">{bio}</p>
    </div>
  );
};
export default ProfileCard;
