import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { Benefits } from './components/Benefits';
import { Certifications } from './components/Certifications';
import { Ingredients } from './components/Ingredients';
import { Feedback } from './components/Feedback';
import { About } from './components/About';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-14 sm:pt-16 lg:pt-20">
        <Hero />
        <Products />
        <Benefits />
        <Certifications />
        <Ingredients />
        <Feedback />
        <About />
      </main>
      <Footer />
    </div>
  );
}
