import React from 'react';

const EducationTimeline = () => {
  const educationData = [
    {
      title: "Primary School",
      school: "G.V.M's K.G. & Primary School",
      status: "Completed",
      isCurrent: false,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      title: "SSC (Secondary School)",
      school: "A. J. De Almeida High School",
      status: "Completed",
      isCurrent: false,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      title: "HSSC (Higher Secondary)",
      school: "GVM's Adarsh Higher Secondary School",
      status: "Completed",
      isCurrent: false,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      title: "B.E. — Computer Engineering",
      school: "Padre Conceicao College of Engineering",
      status: "1st Year · Sem 2 · Currently Pursuing",
      isCurrent: true,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-black px-6 py-24 sm:px-12 lg:px-24 font-sans text-white selection:bg-white/10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-16 tracking-wide text-center lg:text-left">
          Education Journey
        </h2>

        <div className="relative">
          {/* Horizontal connecting line (visually connects icons) */}
          <div className="absolute left-[12.5%] right-[12.5%] top-6 h-px bg-white/20 z-0 hidden lg:block"></div>

          {/* Use flex-col for mobile and flex-row for larger screens */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start lg:space-x-8 space-y-12 lg:space-y-0">
            {educationData.map((item, index) => (
              <div key={index} className="relative flex lg:flex-col flex-row items-center lg:items-start lg:w-1/4 group w-full lg:min-w-50">
                
                {/* Timeline Icon Wrapper */}
                <div className="relative z-10 shrink-0 lg:mb-12 lg:mr-0 mr-6 md:mr-8 lg:self-center">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-full border-2 transition-colors duration-300
                    ${item.isCurrent 
                      ? 'border-white text-white shadow-[0_0_15px_rgba(255,255,255,0.2)] bg-black' 
                      : 'border-white/30 text-white/50 group-hover:border-white group-hover:text-white bg-black'
                    }`}
                  >
                    {item.icon}
                  </div>
                </div>

                {/* Content Card */}
                <div className={`flex-1 bg-black rounded-2xl p-6 border transition-all duration-300 w-full lg:text-center
                  ${item.isCurrent 
                    ? 'border-white shadow-lg' 
                    : 'border-white/20 shadow-md hover:border-white/40'
                  }`}
                >
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-sm md:text-base mb-4">
                    {item.school}
                  </p>

                  {/* Status Pill */}
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
                    ${item.isCurrent 
                      ? 'bg-white/10 text-white border border-white/20' 
                      : 'bg-white/5 text-white/70'
                    }`}
                  >
                    {item.isCurrent && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white mr-2"></span>
                    )}
                    {item.status}
                  </span>
                </div>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationTimeline;