import { motion } from 'framer-motion';

export function Contact() {
  return (
    <section id="contact" className="py-32 px-6">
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
            İletişim
          </div>
          <h2 className="text-white">Bizi Ziyaret Edin</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <motion.div 
            className="space-y-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            {/* Address */}
            <div>
              <h3 className="text-white mb-4 tracking-wide uppercase text-sm gold-accent">
                Konum
              </h3>
              <p className="text-white/70 text-lg leading-relaxed">
                Bağdat Caddesi No: 429<br />
                Suadiye, Kadıköy<br />
                İstanbul, Türkiye
              </p>
            </div>

            {/* Hours */}
            <div>
              <h3 className="text-white mb-4 tracking-wide uppercase text-sm gold-accent">
                Açılış Saatleri
              </h3>
              <div className="space-y-2 text-white/70">
                <div className="flex justify-between max-w-xs">
                  <span>Salı - Perşembe</span>
                  <span>17:30 - 22:00</span>
                </div>
                <div className="flex justify-between max-w-xs">
                  <span>Cuma - Cumartesi</span>
                  <span>17:30 - 22:30</span>
                </div>
                <div className="flex justify-between max-w-xs">
                  <span>Pazar - Pazartesi</span>
                  <span className="gold-accent">Kapalı</span>
                </div>
              </div>
              <p className="text-gold-accent text-sm mt-4">
                Rezervasyon Zorunludur
              </p>
            </div>

            {/* Contact Details */}
            <div>
              <h3 className="text-white mb-4 tracking-wide uppercase text-sm gold-accent">
                İletişime Geçin
              </h3>
              <div className="space-y-3 text-white/70">
                <p>
                  <span className="text-white/50 block mb-1 text-sm">Rezervasyon</span>
                  rezervasyon@atelier29.com<br />
                  +90 (216) 555-2929
                </p>
                <p className="pt-4">
                  <span className="text-white/50 block mb-1 text-sm">Genel Sorular</span>
                  bilgi@atelier29.com<br />
                  +90 (216) 555-2930
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-white mb-4 tracking-wide uppercase text-sm gold-accent">
                Bizi Takip Edin
              </h3>
              <div className="flex gap-6">
                <a href="#" className="cursor-pointer text-white/60 hover:text-gold-accent transition-colors">
                  Instagram
                </a>
                <a href="#" className="cursor-pointer text-white/60 hover:text-gold-accent transition-colors">
                  Facebook
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div 
            className="h-[600px] w-full"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-full h-full border border-gold-accent/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3012.0847673579283!2d29.107933776434597!3d40.96464927135899!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac7f1f87de62d%3A0x5b94c2d3c6e6c6e6!2zQmHEn2RhdCBDZC4sIFN1YWRpeWUsIDM0NzQwIEthZMSxa8O2eS_EsHN0YW5idWw!5e0!3m2!1str!2str!4v1707847230000!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale contrast-125 opacity-80"
              ></iframe>
              {/* Gold overlay effect */}
              <div className="absolute inset-0 pointer-events-none bg-gold-accent/5"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}