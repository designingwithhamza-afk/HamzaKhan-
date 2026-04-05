import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import useLenis from './hooks/useLenis';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import VideoWork from './components/VideoWork';
import GraphicDesign from './components/GraphicDesign';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [showContent, setShowContent] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Initialize Lenis smooth scroll
  try {
    useLenis();
  } catch (err) {
    console.warn('Lenis initialization failed:', err);
  }

  // Handle loader completion
  const handleLoaderComplete = () => {
    setIsLoading(false);
    setShowContent(true);
  };

  // Skip loader if already loaded this session
  useEffect(() => {
    const hasLoaded = sessionStorage.getItem('portfolioLoaded');
    if (hasLoaded) {
      setIsLoading(false);
      setShowContent(true);
    }
  }, []);

  // Refresh ScrollTrigger after content loads
  useEffect(() => {
    if (!isLoading && showContent) {
      ScrollTrigger.refresh();
    }
  }, [isLoading, showContent]);

  return (
    <Router>
      <div className="relative">
        {/* Loader */}
        {isLoading && <Loader onComplete={handleLoaderComplete} />}

        {/* Custom Cursor (desktop only) */}
        {/* <CustomCursor /> */}

        {/* Main Content */}
        <div className="opacity-100">
          <Routes>
            <Route path="/" element={
              <>
                <Navbar />
                <main>
                  <Hero />
                  <Work />
                  <VideoWork />
                  <GraphicDesign />
                  <About />
                  <Services />
                  <Testimonials />
                  <Contact />
                </main>
                <Footer />
                <WhatsAppButton />
              </>
            } />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
