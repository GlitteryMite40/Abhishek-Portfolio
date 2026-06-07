import React from 'react';

const ProjectBox = ({ title, description, tags, icon }) => {
  return (
    <div className="bg-black border border-white/20 rounded-2xl p-6 flex flex-col h-full hover:border-white transition-colors duration-300">
      
      {/* Header: Icon & Title */}
      <div className="flex items-center mb-5 space-x-4">
        <div className="w-10 h-10 shrink-0 flex items-center justify-center border border-white rounded-full text-white">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-white tracking-wide">
          {title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-white/80 grow mb-6 leading-relaxed text-sm md:text-base">
        {description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="px-4 py-1.5 border border-white/40 text-white text-xs font-medium rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
      
    </div>
  );
};

export default ProjectBox;