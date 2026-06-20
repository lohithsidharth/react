import React from 'react';
import ProfileCard from './components/ProfileCard';

function App() {
  return (
    <div className="App">
      <ProfileCard
        name="John Doe"
        bio="A passionate web developer."
        image="https://via.placeholder.com/100"
        initialBgColor="#ffffff"
      />
    </div>
  );
}
export default App;
