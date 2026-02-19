import { motion } from 'framer-motion';

export function Philosophy() {
  return (
    <section className="py-32 px-6 bg-black">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="gold-accent tracking-[0.3em] text-sm uppercase mb-4">
            Felsefe
          </div>
          <h2 className="text-white mb-8">Zarafet Sanatı</h2>
        </motion.div>

        {/* Content */}
        <motion.div 
          className="space-y-8 text-white/70 text-lg leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="first-letter:text-7xl first-letter:gold-accent first-letter:font-serif first-letter:mr-3 first-letter:float-left first-letter:leading-none">
            Atelier 29'da, yemek yemenin sadece beslenme olmadığına inanıyoruz—bu anların bir orkestrasyonu, 
            lezzetlerin bir senfonisi ve insan bağının bir kutlamasıdır. Mutfağımızdan çıkan her tabak bir tuval, 
            her malzeme mutfak mükemmelliğine olan sürekli arayışımızda bir fırça darbesidir.
          </p>

          <p>
            Felsefemiz, en iyi dönemlerindeki malzemelere duyulan saygıya dayanır; bizimle aynı ödünsüz 
            standartları paylaşan zanaatkarlardan temin edilir. Gerçek lüksün fazlalıkta değil, saflıkta, 
            mevsimsellikte ve bütünlükte yattığını anlayan çiftçiler, balıkçılar ve yabani ürün toplayıcılarıyla 
            çalışıyoruz.
          </p>

          <p>
            Bolluk çağında, biz kısıtlamayı seçiyoruz. Menümüz mevsimlerle birlikte evrim geçiriyor, bulunabilirlik 
            ya da kalite konusunda ödün vermeyi reddediyor. Her yemek, tekniğin ilhama hizmet ettiği ve sunumun 
            lezzeti onurlandırdığı sayısız saatlik inceltmenin sonucudur.
          </p>

          <motion.div 
            className="pt-8 border-t border-gold-accent/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <p className="gold-accent italic text-center text-xl">
              "Mükemmellik ulaşılabilir değildir, ama mükemmelliği kovalarsak mükemmeliyeti yakalayabiliriz."
            </p>
            <p className="text-center text-white/40 mt-4 text-sm tracking-wider">
              — Yol Gösterici İlkemiz
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}