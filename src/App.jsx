import React, { useEffect } from 'react'
import Page1 from './components/page1/Page1'
import Page2 from './components/page2/page2'
import Navbar from './components/page1/Navbar'
import Page3 from './components/page3/Page3'
import Page4 from './components/Page4/Page4'
import Page5 from './components/Page5/Page5'
const App = () => {
  useEffect(() => {
    // Scroll to home on app load/refresh with a small delay to ensure DOM is ready
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  }, []);

  return (
    <div className='bg-black w-full'> 
      <Navbar />
      <div id='home'>
        <Page1/>
      </div>
      <div id='about'>
        <Page2/>
      </div>
      <div id='skills'>
        <Page3  />
      </div>
      <div id='education'>
        <Page4 />
      </div>
      <div id='projects'>
        <Page5 />
      </div>
    </div>
  )
}
export default App