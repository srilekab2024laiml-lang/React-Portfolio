import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <div className="bg-mesh"></div>
      <div className="app-container">
        <Hero />
        <About />
        <Projects />
        <Footer />
      </div>
    </>
  );
}

export default App;
