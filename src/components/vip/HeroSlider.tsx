import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, TrendingUp, Zap } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'Fresh Daily',
    subtitle: 'Premium produce delivered from farm to table',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=500&fit=crop',
    cta: 'Shop Fresh',
    gradient: 'from-green-600 to-emerald-700'
  },
  {
    id: 2,
    title: 'Weekly Deals',
    subtitle: 'Save big on your favorite groceries',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1200&h=500&fit=crop',
    cta: 'View Deals',
    gradient: 'from-emerald-600 to-teal-700'
  },
  {
    id: 3,
    title: 'Quality Guaranteed',
    subtitle: 'Fresh dairy, meat, and bakery items daily',
    image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=1200&h=500&fit=crop',
    cta: 'Shop Now',
    gradient: 'from-teal-600 to-green-700'
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000); // Auto-slide every 4 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  };

  return (
    <div 
      className="relative h-[500px] md:h-[650px] w-full overflow-hidden group"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === currentSlide
              ? 'opacity-100 translate-x-0'
              : index < currentSlide
              ? 'opacity-0 -translate-x-full'
              : 'opacity-0 translate-x-full'
          }`}
        >
          {/* Background Image */}
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient} opacity-85`} />
          
          {/* Floating Decorative Elements */}
          <div className="absolute top-10 left-10 animate-bounce opacity-20">
            <Sparkles className="w-16 h-16 text-white" />
          </div>
          <div className="absolute bottom-20 right-20 animate-pulse opacity-20">
            <TrendingUp className="w-20 h-20 text-white" />
          </div>
          <div className="absolute top-1/3 right-10 animate-bounce opacity-10" style={{ animationDelay: '1s' }}>
            <Zap className="w-24 h-24 text-white" />
          </div>
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center text-white">
            <div className="text-center px-4 max-w-5xl">
              {/* Badge */}
              <div className="inline-block mb-4 animate-fade-in-up">
                <span className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold border-2 border-white/30">
                  ⚡ Limited Time Offer
                </span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-extrabold mb-6 animate-fade-in-up drop-shadow-2xl leading-tight">
                {slide.title}
              </h1>
              <p className="text-2xl md:text-4xl mb-10 md:mb-12 animate-fade-in-up animation-delay-200 drop-shadow-lg font-medium">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-400">
                <button className="bg-white text-green-700 px-10 md:px-12 py-4 md:py-5 rounded-full font-bold text-lg md:text-xl hover:bg-green-50 transform hover:scale-110 transition-all shadow-2xl hover:shadow-green-500/50 flex items-center space-x-2">
                  <span>{slide.cta}</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button className="bg-transparent border-3 border-white text-white px-10 md:px-12 py-4 md:py-5 rounded-full font-bold text-lg md:text-xl hover:bg-white/10 backdrop-blur-sm transform hover:scale-110 transition-all shadow-2xl flex items-center space-x-2">
                  <Sparkles className="w-5 h-5" />
                  <span>View Deals</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows - Bigger & More Prominent */}
      <button
        onClick={prevSlide}
        className="absolute left-6 md:left-8 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 backdrop-blur-md text-white p-4 md:p-5 rounded-full transition-all opacity-0 group-hover:opacity-100 shadow-2xl hover:scale-110 border-2 border-white/40"
      >
        <ChevronLeft className="w-7 h-7 md:w-8 md:h-8" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 md:right-8 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 backdrop-blur-md text-white p-4 md:p-5 rounded-full transition-all opacity-0 group-hover:opacity-100 shadow-2xl hover:scale-110 border-2 border-white/40"
      >
        <ChevronRight className="w-7 h-7 md:w-8 md:h-8" />
      </button>

      {/* Modern Progress Dots with Numbers */}
      <div className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-3 bg-black/20 backdrop-blur-md px-6 py-3 rounded-full">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSlide(index);
              setIsAutoPlaying(false);
            }}
            className={`transition-all relative ${
              index === currentSlide
                ? 'w-12 h-4 bg-white shadow-lg'
                : 'w-4 h-4 bg-white/40 hover:bg-white/60'
            } rounded-full`}
          >
            {index === currentSlide && (
              <span className="absolute inset-0 flex items-center justify-center text-green-700 text-xs font-bold">
                {index + 1}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

