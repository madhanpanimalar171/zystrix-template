import { useState, useEffect } from 'react';
import TopContactBar from './TopContactBar';
import Navbar from './Navbar';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300">
      {/* Top Contact Bar - hides smoothly on scroll for compact sticky navbar */}
      <div
        className={`transition-all duration-300 overflow-hidden ${
          isScrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'
        }`}
      >
        <TopContactBar />
      </div>

      {/* Main Glass Navbar */}
      <Navbar isScrolled={isScrolled} />
    </header>
  );
}
