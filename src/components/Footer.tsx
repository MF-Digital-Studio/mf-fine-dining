export function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Brand & Description */}
        <div className="text-center mb-12">
          <h3 className="gold-accent tracking-[0.3em] text-lg mb-4">ATELIER 29</h3>
          <p className="text-white/60 leading-relaxed max-w-2xl mx-auto">
            Mutfak sanatının zamansız zarafetle buluştuğu samimi bir ortam.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© 2026 Atelier 29. Tüm hakları saklıdır.</p>
          <div className="flex gap-8">
            <a href="#" className="cursor-pointer hover:text-gold-accent transition-colors">Gizlilik Politikası</a>
            <a href="#" className="cursor-pointer hover:text-gold-accent transition-colors">Kullanım Şartları</a>
          </div>
        </div>
      </div>
    </footer>
  );
}