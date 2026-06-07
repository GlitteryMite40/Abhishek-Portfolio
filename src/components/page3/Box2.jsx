import React from 'react'

const Box2 = ({ title, skills }) => {
  return (
     <div className="bg-black border border-white/50 rounded-2xl p-6 shadow-lg hover:border-white transition-colors duration-300 flex flex-col">
      <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5">
        {title}
      </h3>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-black min-h-fit min-w-fit text-white border border-white/50 text-sm font-medium px-4 py-2 rounded-full hover:border-white transition-colors cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default Box2