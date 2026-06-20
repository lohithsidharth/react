import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  const title = 'React Props Demo';
  const tagline = 'Understanding Props in React';
  const copyright = '2025 My React App';

  return (
    <div>
      <Header title={title} />
      <main>
        <p>This is the main content of the application.</p>
      </main>
      <Footer tagline={tagline} copyright={copyright} />
    </div>
  );
}
export default App;
