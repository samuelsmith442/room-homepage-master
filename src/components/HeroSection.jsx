import React, { useState, useEffect } from 'react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      id: 1,
      image: '/images/desktop-image-hero-1.jpg',
      mobileImage: '/images/mobile-image-hero-1.jpg',
      title: 'Discover innovative ways to decorate',
      description: 'We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.'
    },
    {
      id: 2,
      image: '/images/desktop-image-hero-2.jpg',
      mobileImage: '/images/mobile-image-hero-2.jpg',
      title: 'We are available all across the globe',
      description: 'With stores all over the world, it\'s easy for you to find furniture for your home or place of business. Locally, we\'re in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don\'t hesitate to contact us today.'
    },
    {
      id: 3,
      image: '/images/desktop-image-hero-3.jpg',
      mobileImage: '/images/mobile-image-hero-3.jpg',
      title: 'Manufactured with the best materials',
      description: 'Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        prevSlide();
        setIsAutoPlaying(false);
      } else if (event.key === 'ArrowRight') {
        nextSlide();
        setIsAutoPlaying(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleSlideChange = (direction) => {
    setIsAutoPlaying(false);
    if (direction === 'next') {
      nextSlide();
    } else {
      prevSlide();
    }
  };

  return (
    <section className="relative flex flex-col lg:flex-row overflow-hidden">
      {/* Image Section */}
      <div className="relative lg:w-[55%] h-[60vh] lg:h-auto overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-105'
            }`}
          >
            <picture>
              <source media="(min-width: 1024px)" srcSet={slide.image} />
              <img
                src={slide.mobileImage}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent lg:hidden"></div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 lg:hidden">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentSlide(index);
                setIsAutoPlaying(false);
              }}
              className={`w-2 h-2 rounded-full smooth-transition ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>

      {/* Navigation Arrows - Positioned at the boundary between image and content */}
      <div className="absolute bottom-0 right-0 lg:right-auto lg:left-[55%] flex shadow-lg z-20">
          <button
            onClick={() => handleSlideChange('prev')}
            className="bg-black hover:bg-gray-800 text-white p-4 lg:p-6 smooth-transition hover-lift group"
            aria-label="Previous slide"
          >
            <svg width="14" height="24" viewBox="0 0 14 24" fill="none" className="group-hover:scale-110 smooth-transition">
              <path d="M13 1L1 12L13 23" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
          <button
            onClick={() => handleSlideChange('next')}
            className="bg-black hover:bg-gray-800 text-white p-4 lg:p-6 smooth-transition hover-lift group"
            aria-label="Next slide"
          >
            <svg width="14" height="24" viewBox="0 0 14 24" fill="none" className="group-hover:scale-110 smooth-transition">
              <path d="M1 1L13 12L1 23" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>

      {/* Content Section */}
      <div className="lg:w-[45%] flex items-center p-8 lg:pl-20 lg:pr-12 lg:py-16 bg-white relative">
        <div className="max-w-lg animate-fade-in">
          <h2 className="heading-primary text-3xl lg:text-4xl xl:text-5xl mb-6 leading-tight">
            {slides[currentSlide].title}
          </h2>
          <p className="body-text mb-8 leading-relaxed text-base lg:text-lg">
            {slides[currentSlide].description}
          </p>
          <button className="group flex items-center space-x-4 text-black hover:text-gray-600 smooth-transition button-text text-sm hover-lift">
            <span>Shop Now</span>
            <svg 
              width="40" 
              height="12" 
              viewBox="0 0 40 12" 
              fill="none"
              className="group-hover:translate-x-2 smooth-transition"
            >
              <path d="M34 1L39 6L34 11M39 6H1" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>
        
        {/* Decorative Element */}
        <div className="absolute top-8 right-8 w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full opacity-20 animate-float hidden lg:block"></div>
      </div>
    </section>
  );
};

export default HeroSection;