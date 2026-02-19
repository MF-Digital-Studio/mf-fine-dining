import { useState } from 'react';
import { motion } from 'framer-motion';

export function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (mock for now)
    alert('Rezervasyon talebiniz için teşekkür ederiz. Onay için en kısa sürede sizinle iletişime geçeceğiz.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-32 px-6 bg-black" id="reservation">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="gold-accent tracking-[0.3em] text-sm uppercase mb-4">
            Rezervasyon
          </div>
          <h2 className="text-white mb-6">Deneyiminizi Ayırtın</h2>
          <p className="text-white/60 text-lg">
            Masalar sınırlıdır. En az iki hafta önceden rezervasyon yapmanızı öneriyoruz.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form 
          onSubmit={handleSubmit} 
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-white/70 mb-3 tracking-wide text-sm uppercase">
                Ad Soyad
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-gold-accent focus:outline-none transition-colors"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-white/70 mb-3 tracking-wide text-sm uppercase">
                E-posta Adresi
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-gold-accent focus:outline-none transition-colors"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-white/70 mb-3 tracking-wide text-sm uppercase">
                Telefon Numarası
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-gold-accent focus:outline-none transition-colors"
              />
            </div>

            {/* Guests */}
            <div>
              <label htmlFor="guests" className="block text-white/70 mb-3 tracking-wide text-sm uppercase">
                Misafir Sayısı
              </label>
              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-gold-accent focus:outline-none transition-colors"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num} className="bg-black">
                    {num} {num === 1 ? 'Kişi' : 'Kişi'}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label htmlFor="date" className="block text-white/70 mb-3 tracking-wide text-sm uppercase">
                Tercih Edilen Tarih
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-gold-accent focus:outline-none transition-colors"
              />
            </div>

            {/* Time */}
            <div>
              <label htmlFor="time" className="block text-white/70 mb-3 tracking-wide text-sm uppercase">
                Tercih Edilen Saat
              </label>
              <select
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-gold-accent focus:outline-none transition-colors"
              >
                <option value="" className="bg-black">Bir saat seçin</option>
                <option value="17:30" className="bg-black">17:30</option>
                <option value="18:00" className="bg-black">18:00</option>
                <option value="18:30" className="bg-black">18:30</option>
                <option value="19:00" className="bg-black">19:00</option>
                <option value="19:30" className="bg-black">19:30</option>
                <option value="20:00" className="bg-black">20:00</option>
                <option value="20:30" className="bg-black">20:30</option>
                <option value="21:00" className="bg-black">21:00</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-8 text-center">
            <button
              type="submit"
              className="cursor-pointer bg-gold-accent text-black px-16 py-4 tracking-wider uppercase text-sm hover:bg-[#c09d2e] transition-colors duration-300"
            >
              Rezervasyon Talep Et
            </button>
            <p className="text-white/40 text-sm mt-6">
              Rezervasyonlar müsaitlik durumuna ve onaya tabidir
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}