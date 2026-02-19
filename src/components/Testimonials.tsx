import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    quote: "Atelier 29'da bir akşam sadece akşam yemeği değil—bir keşif. Her tabak bir şaheser, her an unutulmazdı.",
    author: "Catherine Wells",
    title: "Yemek Eleştirmeni, Gourmet Dergisi"
  },
  {
    id: 2,
    quote: "Detaylara gösterilen özen olağanüstü. Bu, yemek yemenin bir sanat formuna yükseltilmesi; her unsurun düşünüldüğü ve mükemmelleştirildiği bir yer.",
    author: "Marcus Chen",
    title: "Michelin Müfettişi"
  },
  {
    id: 3,
    quote: "Şef Julien gerçekten özel bir şey yarattı. Ruha hitap eden, yeniliğin ve geleneğin nadir bir kombinasyonu.",
    author: "Sophie Laurent",
    title: "Mutfak Yazarı"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="gold-accent tracking-[0.3em] text-sm uppercase mb-4">
            Övgüler
          </div>
          <h2 className="text-white">Ne Dediler</h2>
        </motion.div>

        {/* Testimonials */}
        <div className="space-y-16">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id} 
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              {/* Divider line above */}
              <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-accent/30 to-transparent mb-12"></div>
              
              <div className="max-w-4xl mx-auto text-center">
                {/* Quote */}
                <p className="text-white/90 text-2xl md:text-3xl leading-relaxed mb-8 italic">
                  "{testimonial.quote}"
                </p>
                
                {/* Author */}
                <div>
                  <p className="gold-accent tracking-wider uppercase text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-white/40 text-sm mt-2">
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Final divider line */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-accent/30 to-transparent mt-12"></div>
        </div>
      </div>
    </section>
  );
}