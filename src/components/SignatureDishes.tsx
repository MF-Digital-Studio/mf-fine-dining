import { motion } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';

const dishes = [
  {
    id: 1,
    name: "Wagyu Mükemmelliği",
    description: "24 ay yıllandırılmış Japon A5 wagyu, trüf emülsiyonu, mevsim sebzeleri",
    image: "https://images.unsplash.com/photo-1571805268214-e9d753350217?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmaW5lJTIwZGluaW5nJTIwcGxhdGVkJTIwZGlzaCUyMGRhcmslMjBlbGVnYW50fGVufDF8fHx8MTc3MDg0ODAzMXww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    name: "Okyanusun Fısıltısı",
    description: "Hokkaido tarak, havyar, yuzu beurre blanc, mikro otlar",
    image: "https://images.unsplash.com/photo-1743193144044-fb58eb902b91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZm9vZCUyMGJsYWNrJTIwcGxhdGUlMjBhcnRpc3RpY3xlbnwxfHx8fDE3NzA4NDgwMzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    name: "Ruhani Tatlı",
    description: "Bitter çikolata küre, çarkıfelek meyvesi cremeux, yenilebilir altın varak",
    image: "https://images.unsplash.com/photo-1741244133042-970251e76066?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZGVzc2VydCUyMGVsZWdhbnQlMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzcwODQ4MDMyfDA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export function SignatureDishes() {
  return (
    <section id="dishes" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="gold-accent tracking-[0.3em] text-sm uppercase mb-4">
            İmza Koleksiyonu
          </div>
          <h2 className="text-white">Mutfak Şaheserleri</h2>
        </motion.div>

        {/* Dishes Grid */}
        <div className="space-y-32">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              className={`flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } gap-12 items-center`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              {/* Image */}
              <motion.div 
                className="w-full md:w-1/2 overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.6 }}
              >
                <ImageWithFallback
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>

              {/* Content */}
              <motion.div 
                className="w-full md:w-1/2 px-4 md:px-12"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="max-w-md">
                  <h3 className="mb-6 text-white">{dish.name}</h3>
                  <div className="w-16 h-px bg-gold-accent mb-6"></div>
                  <p className="text-white/60 text-lg leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}