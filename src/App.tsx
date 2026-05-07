import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedTreatments from './components/FeaturedTreatments';
import MoreServices from './components/MoreServices';
import Differentials from './components/Differentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedTreatments />
        <MoreServices />
        <Differentials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
