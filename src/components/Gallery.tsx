import { motion } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';

const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1636871522968-9de4fa3a5702?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZGlzaCUyMHByZXNlbnRhdGlvbiUyMG1pY2hlbGlufGVufDF8fHx8MTc3MDg0ODAzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Gourmet dish presentation"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1571805268214-e9d753350217?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmaW5lJTIwZGluaW5nJTIwcGxhdGVkJTIwZGlzaCUyMGRhcmslMjBlbGVnYW50fGVufDF8fHx8MTc3MDg0ODAzMXww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Fine dining plated dish"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1764358868789-400fb3d39fb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBkYXJrJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzA4NDgwMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Restaurant interior"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1743193144044-fb58eb902b91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZm9vZCUyMGJsYWNrJTIwcGxhdGUlMjBhcnRpc3RpY3xlbnwxfHx8fDE3NzA4NDgwMzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Artistic food presentation"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1741244133042-970251e76066?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZGVzc2VydCUyMGVsZWdhbnQlMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzcwODQ4MDMyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Elegant dessert"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1592656431823-6dd2a427a30b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjaGVmJTIwcG9ydHJhaXQlMjBsdXh1cnklMjByZXN0YXVyYW50fGVufDF8fHx8MTc3MDg0ODAzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Chef at work"
  }
];

export function Gallery() {
  return (
    <section className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="gold-accent tracking-[0.3em] text-sm uppercase mb-4">
            Galeri
          </div>
          <h2 className="text-white">Görsel Yolculuk</h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div 
              key={image.id} 
              className="relative overflow-hidden aspect-square group cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gold-accent/0 group-hover:bg-gold-accent/10 transition-colors duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}