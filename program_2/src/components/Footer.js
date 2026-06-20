import React from 'react';

function Footer({ tagline, copyright }) {
  return (
    <footer>
      <p>{tagline}</p>
      <small>{copyright}</small>
    </footer>
  );
}
export default Footer;
