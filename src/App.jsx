import React from 'react';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import TechStack from './components/TechStack';
import Footer from './components/Footer';
import './App.css';

const App = () => {
  return (
    <div className="app-container">
      <main>
        <Hero />
        <AboutMe />
        <TechStack />
      </main>
      <Footer />
    </div>
  );
};

export default App;
