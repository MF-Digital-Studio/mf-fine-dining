import { motion } from 'framer-motion';

const menuCategories = [
  {
    category: "Amuse-Bouche",
    items: [
      {
        name: "İstiridye Mignonette",
        description: "Taze istiridye, şampanya sirkesi, arpacık soğanı",
        price: "320"
      },
      {
        name: "Foie Gras Torchon",
        description: "Ördek ciğeri, incir kompostosu, brioche",
        price: "580"
      }
    ]
  },
  {
    category: "Başlangıçlar",
    items: [
      {
        name: "Hokkaido Tarağı",
        description: "Tavada kavrulmuş tarak, havyar, yuzu beurre blanc",
        price: "820"
      },
      {
        name: "Istakoz Çorbası",
        description: "Maine ıstakozu, konyak, frenk maydanozu",
        price: "690"
      },
      {
        name: "Burrata & Eski Domates",
        description: "İthal burrata, yıllandırılmış balsamik, mikro fesleğen",
        price: "510"
      }
    ]
  },
  {
    category: "Ana Yemekler",
    items: [
      {
        name: "Wagyu Mükemmelliği",
        description: "24 ay yıllandırılmış Japon A5 wagyu, trüf emülsiyonu",
        price: "2.950"
      },
      {
        name: "Dover Dil Balığı Meunière",
        description: "Bütün Dover balığı, kahverengi tereyağı, kapari, limon",
        price: "1.420"
      },
      {
        name: "Ördek Göğsü",
        description: "Muscovy ördek, kiraz redüksiyonu, bebek sebzeler",
        price: "1.130"
      },
      {
        name: "Kuzu Pirzola",
        description: "Colorado kuzu, otlu kabuk, patates fondant",
        price: "1.310"
      }
    ]
  },
  {
    category: "Tatlılar",
    items: [
      {
        name: "Bitter Çikolata Küre",
        description: "Valrhona çikolata, çarkıfelek meyvesi, yenilebilir altın",
        price: "440"
      },
      {
        name: "Crème Brûlée",
        description: "Madagaskar vanilyası, karamelize şeker",
        price: "330"
      },
      {
        name: "Mevsim Tart'ı",
        description: "Şefin seçtiği mevsimlik meyveler",
        price: "400"
      }
    ]
  }
];

export function Menu() {
  return (
    <section id="menu" className="py-32 px-6 bg-black">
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
            Menü
          </div>
          <h2 className="text-white mb-6">Mutfak Seçkisi</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Menümüz mevsimlerle değişir ve en iyi malzemeleri doruk noktalarında kutlar
          </p>
        </motion.div>

        {/* Menu Categories */}
        <div className="space-y-20">
          {menuCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              {/* Category Title */}
              <div className="text-center mb-12">
                <h3 className="gold-accent tracking-[0.2em] uppercase mb-4">
                  {category.category}
                </h3>
                <div className="w-24 h-px bg-gold-accent mx-auto"></div>
              </div>

              {/* Menu Items */}
              <div className="space-y-8 max-w-4xl mx-auto">
                {category.items.map((item, itemIdx) => (
                  <motion.div 
                    key={itemIdx} 
                    className="group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: itemIdx * 0.1 }}
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h4 className="text-white text-xl tracking-wide group-hover:text-gold-accent transition-colors">
                        {item.name}
                      </h4>
                      <div className="flex-shrink-0 gold-accent text-xl">
                        ₺{item.price}
                      </div>
                    </div>
                    <p className="text-white/60 leading-relaxed pr-16">
                      {item.description}
                    </p>
                    {/* Divider */}
                    {itemIdx < category.items.length - 1 && (
                      <div className="w-full h-px bg-white/10 mt-8"></div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tasting Menu Note */}
        <motion.div 
          className="mt-20 text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="border border-gold-accent/30 p-8">
            <h4 className="gold-accent tracking-wider uppercase text-sm mb-4">
              Şefin Tadım Menüsü
            </h4>
            <p className="text-white/70 mb-4">
              En seçkin yemeklerimizden oluşan özenle hazırlanmış yedi tabak bir yolculuk deneyimleyin
            </p>
            <p className="text-gold-accent text-2xl">
              ₺3.550 kişi başı
            </p>
            <p className="text-white/40 text-sm mt-4">
              Şarap eşleştirmesi ek ₺1.720
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}