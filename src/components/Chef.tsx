import { motion } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Chef() {
  return (
    <section id="chef" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div 
            className="order-2 md:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1592656431823-6dd2a427a30b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjaGVmJTIwcG9ydHJhaXQlMjBsdXh1cnklMjByZXN0YXVyYW50fGVufDF8fHx8MTc3MDg0ODAzMnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Executive Chef"
                className="w-full h-[600px] object-cover"
              />
              {/* Decorative gold corner */}
              <motion.div 
                className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-gold-accent"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              ></motion.div>
              <motion.div 
                className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-gold-accent"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              ></motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div 
            className="order-1 md:order-2 px-4 md:px-12"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="gold-accent tracking-[0.3em] text-sm uppercase mb-4">
              Baş Şef
            </div>
            <h2 className="text-white mb-8">Julien Marchand</h2>
            
            <div className="space-y-6 text-white/70 leading-relaxed">
              <p>
                Paris, Tokyo ve New York'taki Michelin yıldızlı restoranlarda yirmi yılı aşkın deneyime 
                sahip Şef Julien Marchand, Atelier 29'a eşsiz bir vizyon getiriyor.
              </p>
              
              <p>
                Efsanevi ustalardan eğitim alan ve büyükannesinin kır mutfağından ilham alan Julien'in 
                mutfağı, klasik Fransız tekniğini modern yenilikle birleştiriyor. Yaklaşımı hem saygılı 
                hem de devrimci—geleneği onurlandırırken korkusuzca lezzetin yeni sınırlarını keşfediyor.
              </p>
              
              <p>
                Atelier 29'da, gastronominin tabağı aştığı ve doku, koku ve hatıra aracılığıyla sürükleyici 
                bir yolculuğa dönüştüğü bir alan yarattı.
              </p>

              <motion.div 
                className="pt-8 space-y-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gold-accent"></div>
                  <span className="text-white/90">3 Michelin Yıldızı</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gold-accent"></div>
                  <span className="text-white/90">James Beard Ödülü Sahibi</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gold-accent"></div>
                  <span className="text-white/90">Dünyanın En İyi 50 Restoranı</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}