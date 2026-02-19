import { motion } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Animation */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1764358868789-400fb3d39fb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBkYXJrJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzA4NDgwMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Luxury restaurant interior"
          className="w-full h-full object-cover animate-ken-burns"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-6 text-center">
        <motion.div 
          className="max-w-5xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Logo/Brand */}
          <motion.div 
            className="mb-8 gold-accent tracking-[0.3em] text-sm uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Atelier 29
          </motion.div>

          {/* Headline */}
          <motion.h1 
            className="mb-6 text-white text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Lezzetin Ötesinde Bir Deneyim.
          </motion.h1>

          {/* Subtext */}
          <motion.p 
            className="text-white/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Mutfak sanatının zamansız zarafetle buluştuğu samimi bir ortam
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <button 
              onClick={() => scrollToSection('reservation')}
              className="cursor-pointer bg-gold-accent text-black px-12 py-4 tracking-wider uppercase text-sm hover:bg-[#c09d2e] transition-colors duration-300"
            >
              Rezervasyon Yap
            </button>
            <button 
              onClick={() => scrollToSection('menu')}
              className="cursor-pointer border border-gold-accent text-gold-accent px-12 py-4 tracking-wider uppercase text-sm hover:bg-gold-accent hover:text-black transition-colors duration-300"
            >
              Menüyü İncele
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold-accent to-transparent animate-pulse"></div>
        </motion.div>
      </div>
    </section>
  );
}