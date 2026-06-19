import React, { useState, useRef, useEffect } from 'react';
import logo from '../../assets/logo.png';
import Btn2 from './Btn2';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const navItems = ['Home', 'About', 'Skills', 'Education', 'Projects'];
  const sectionIds = ['home', 'about', 'skills', 'education', 'projects'];
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [sliderStyle, setSliderStyle] = useState({});
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const tabsRef = useRef([]);

  const handleNavClick = (index) => {
    setActiveIndex(index);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionIds[index]);
    if (element) {
      const offset = window.innerWidth < 1024 ? 80 : 120;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Scroll to home on page load/refresh
  useEffect(() => {
    setTimeout(() => {
      const homeElement = document.getElementById('home');
      if (homeElement) {
        window.scrollTo(0, 0);
      }
    }, 100);
  }, []);

  useEffect(() => {
    const targetIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
    const currentTab = tabsRef.current[targetIndex];
    
    if (currentTab && window.innerWidth >= 1024) {
      setSliderStyle({
        left: `${currentTab.offsetLeft}px`,
        width: `${currentTab.offsetWidth}px`,
        height: `${currentTab.offsetHeight}px`,
      });
    }
  }, [activeIndex, hoveredIndex]);

  return (
    <div className="w-full bg-black/80 backdrop-blur-lg fixed top-0 left-0 right-0 z-50 border-b border-white/10 transition-all duration-300">
      <div className="flex justify-between items-center h-20 md:h-24 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Logo */}
        <div id="logo" className='flex flex-col items-center justify-center h-16 w-16 md:h-20 md:w-20 rounded-full cursor-pointer' onClick={() => handleNavClick(0)}>
          <img src={logo} alt="Logo" className='h-full w-full object-contain' />
        </div>

        {/* Desktop Navigation */}
        <nav className="relative hidden lg:flex items-center gap-1 p-1.5 rounded-3xl 
                        bg-neutral-950/20 backdrop-blur-2xl backdrop-saturate-150
                        border border-white/30 border-b-white/30
                        shadow-[0_1px_1px_rgba(255,255,255,0.05)_inset,0_24px_48px_-12px_rgba(0,0,0,0.6)]">
          
          {/* Sliding Apple Glass Pill */}
          <div
            className="absolute top-1.5 rounded-[18px] 
                       bg-white/8 backdrop-blur-xl
                       border border-white/12 border-b-white/6
                       shadow-[0_1px_0px_rgba(255,255,255,0.1)_inset,0_4px_12px_rgba(0,0,0,0.25)]
                       transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-none"
            style={sliderStyle}
          />

          {/* Interactive Buttons */}
          {navItems.map((item, index) => (
            <button
              key={item}
              ref={(el) => (tabsRef.current[index] = el)}
              onClick={() => handleNavClick(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative z-10 px-4 py-2 text-[14px] font-medium tracking-wide rounded-[18px] 
                          transition-all duration-300 select-none cursor-pointer
                          ${activeIndex === index ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]' : 'text-neutral-400 hover:text-neutral-200'}`}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Contact Button Desktop */}
        <div id='contact-container' className='hidden lg:block'>
          <Btn2 />
        </div>

        {/* Mobile Hamburger Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden z-50 text-white p-2 rounded-lg bg-neutral-900/50 hover:bg-neutral-800 border border-white/10 active:scale-95 transition-all duration-200 cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`fixed inset-x-0 top-20 bg-black/95 backdrop-blur-2xl transition-all duration-300 ease-in-out z-40 lg:hidden flex flex-col items-center justify-center gap-8 border-b border-white/10 ${
          isMenuOpen ? 'opacity-100 translate-y-0 h-[calc(100vh-5rem)] visible' : 'opacity-0 -translate-y-4 h-0 invisible'
        } overflow-hidden`}
      >
        <div className="flex flex-col items-center gap-6 w-full px-8">
          {navItems.map((item, index) => (
            <button
              key={item}
              onClick={() => handleNavClick(index)}
              className={`w-full py-3 text-center text-lg font-medium tracking-wide rounded-2xl transition-all duration-200 cursor-pointer ${
                activeIndex === index 
                  ? 'text-white bg-white/10 border border-white/20' 
                  : 'text-neutral-400 hover:text-neutral-200 active:bg-white/5'
              }`}
            >
              {item}
            </button>
          ))}
          <div className="w-full h-px bg-white/10 my-2" />
          <Btn2 />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
