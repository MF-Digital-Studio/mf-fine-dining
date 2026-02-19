import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { SignatureDishes } from './components/SignatureDishes';
import { Philosophy } from './components/Philosophy';
import { Menu } from './components/Menu';
import { Chef } from './components/Chef';
import { Reservation } from './components/Reservation';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <SignatureDishes />
      <Philosophy />
      <Menu />
      <Chef />
      <Reservation />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}