import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EngineeringHUD } from './EngineeringHUD';
import { Link } from 'react-router-dom';
import { MagneticButton } from '@/components/ui/MagneticButton';

const slides = [
  {
    id: 1,
    title: "Global Marine Automation",
    subtitle: "& Equipment Specialists",
    description: "Reliable sourcing, service, and supply of marine electrical and automation solutions worldwide. Your trusted partner for industrial marine equipment.",
    primaryBtn: { text: "Explore Products", link: "/products" },
    secondaryBtn: { text: "Request a Quote", link: "/contact" },
    image: "https://images.unsplash.com/photo-1542367503-66d2105cc51d?auto=format&fit=crop&q=80" // Ship in ocean // Keeping video for slide 1 might be complex if mixing types. Let's use images for consistency or video for all?  User asked for "images at the background". I will use images for all to be safe and consistent.
  },
  {
    id: 2,
    title: "Expert Marine Services",
    subtitle: "& Technical Support",
    description: "24/7 troubleshooting, installation, and repair services for critical vessel systems. Our engineers are ready to deploy globally.",
    primaryBtn: { text: "View Services", link: "/services" },
    secondaryBtn: { text: "Get Support", link: "/contact" },
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80" // Engineer/Technical
  },
  {
    id: 3,
    title: "Premium Marine Parts",
    subtitle: "& Spares Inventory",
    description: "Access a vast catalog of OEM and aftermarket parts. From sensors to complete navigation suites, we keep your fleet moving.",
    primaryBtn: { text: "Browse Catalog", link: "/products" },
    secondaryBtn: { text: "Quick Order", link: "/quick-order" },
    image: "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80" // Warehouse/Parts
  },
  {
    id: 4,
    title: "Serving Key Industries",
    subtitle: "Across the Oceans",
    description: "Tailored solutions for Commercial Shipping, Offshore Oil & Gas, Luxury Yachting, and Naval Defense sectors.",
    primaryBtn: { text: "Our Industries", link: "/industries" },
    secondaryBtn: { text: "Contact Us", link: "/contact" },
    image: "https://images.unsplash.com/photo-1559825481-12a05cc00344?auto=format&fit=crop&q=80" // Cargo/Industry
  }
];

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000); // Faster timer (4s)
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0 bg-marine-900">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${slides[currentSlide].image})`,
              backgroundColor: '#0a192f' // Fallback color
            }}
          />
        </AnimatePresence>

        {/* Overlay for Contrast */}
        <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/20" />
      </div>

      {/* Digital Twin HUD Overlay */}
      <div className="opacity-60 mix-blend-screen pointer-events-none">
        <EngineeringHUD />
      </div>

      {/* Content Slider */}
      <div className="relative z-10 container-custom px-4">
        <div className="flex items-center justify-between absolute inset-0 pointer-events-none">
          {/* Left Arrow */}
          <button onClick={prevSlide} className="hidden md:flex pointer-events-auto p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm transition-colors -ml-4 z-20">
            <ChevronLeft className="w-8 h-8 text-white/70" />
          </button>
          {/* Right Arrow */}
          <button onClick={nextSlide} className="hidden md:flex pointer-events-auto p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm transition-colors -mr-4 z-20">
            <ChevronRight className="w-8 h-8 text-white/70" />
          </button>
        </div>

        <div className="text-center max-w-4xl mx-auto min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-8">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span className="text-sm font-medium text-accent">Trusted by 500+ Global Clients</span>
              </div>

              {/* Title */}
              <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
                {slides[currentSlide].title}
                <br />
                <span className="text-gradient">{slides[currentSlide].subtitle}</span>
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                {slides[currentSlide].description}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to={slides[currentSlide].primaryBtn.link}>
                  <MagneticButton>
                    <Button variant="hero" size="xl">
                      {slides[currentSlide].primaryBtn.text}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </MagneticButton>
                </Link>
                <Link to={slides[currentSlide].secondaryBtn.link}>
                  <MagneticButton strength={0.5}>
                    <Button variant="heroOutline" size="xl">
                      {slides[currentSlide].secondaryBtn.text}
                    </Button>
                  </MagneticButton>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${currentSlide === index ? "w-8 bg-accent" : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
