import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import ChacinPos from './components/ChacinPos';
import WebServices from './components/WebServices';
import Gallery from './components/Gallery';
import WhatsAppFloat from './components/WhatsAppFloat';
import Projects from './components/Projects';
import About from './components/About';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Gallery />
        <WebServices />
        <ChacinPos />
        <Projects />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CookieBanner />
    </>
  );
}