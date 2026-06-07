import React, { useState, useRef, useEffect } from 'react';
import logo from '../../assets/logo.png';
import Btn2 from './Btn2';
const Navbar = () => {
  const navItems = ['Home', 'About', 'Skills', 'Education', 'Projects'];
  const sectionIds = ['home', 'about', 'skills', 'education', 'projects'];
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [sliderStyle, setSliderStyle] = useState({});
  const tabsRef = useRef([]);

  const handleNavClick = (index) => {
    setActiveIndex(index);
    const element = document.getElementById(sectionIds[index]);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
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
    
    if (currentTab) {
      setSliderStyle({
        left: `${currentTab.offsetLeft}px`,
        width: `${currentTab.offsetWidth}px`,
        height: `${currentTab.offsetHeight}px`,
      });
    }
  }, [activeIndex, hoveredIndex]);

  return (
    /* 
      We use a vibrant colorful background gradient here to demonstrate 
      how the glass realistically refracts and saturates the elements behind it.
    */
    <div className=" flex justify-between items-center bg- w-full bg-black/80 backdrop-blur-lg fixed overflow-hidden ps-10 pe-10 z-50">
      <div id="logo" className='flex flex-col items-center justify-center h-30 w-30  rounded-full'>
          <img src={logo} alt="Logo" className='h-full w-full object-contain' />
        </div>
      {/* Outer Dock Base Layer */}
      <nav className="relative flex items-center gap-1 p-1.5 rounded-3xl 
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
      <div id='contact container' className='p-8'>
       <Btn2 />
      </div>
    </div>
  );
};

export default Navbar;
