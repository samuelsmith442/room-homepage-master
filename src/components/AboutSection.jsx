import React from 'react';

const AboutSection = () => {
  return (
    <section className="flex flex-col lg:flex-row relative overflow-hidden max-w-7xl mx-auto">
      {/* Dark Image */}
      <div className="lg:w-1/3 h-64 lg:h-auto relative group">
        <img
          src="/images/image-about-dark.jpg"
          alt="Modern dark furniture arrangement"
          className="w-full h-full object-cover smooth-transition group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 smooth-transition"></div>
      </div>

      {/* Content */}
      <div className="lg:w-1/3 flex items-center p-8 lg:p-12 bg-white relative">
        <div className="animate-fade-in">
          <h3 className="heading-secondary text-lg mb-4 tracking-widest uppercase">
            About our furniture
          </h3>
          <p className="body-text leading-relaxed text-sm lg:text-base">
            Our multifunctional collection blends design and function to suit your individual taste. 
            Make each room unique, or pick a cohesive theme that best express your interests and what 
            inspires you. Find the furniture pieces you need, from traditional to contemporary styles 
            or anything in between. Product specialists are available to help you create your dream space.
          </p>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-gray-200"></div>
        <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-gray-200"></div>
      </div>

      {/* Light Image */}
      <div className="lg:w-1/3 h-64 lg:h-auto relative group">
        <img
          src="/images/image-about-light.jpg"
          alt="Minimalist white chair design"
          className="w-full h-full object-cover smooth-transition group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 smooth-transition"></div>
      </div>
    </section>
  );
};

export default AboutSection;