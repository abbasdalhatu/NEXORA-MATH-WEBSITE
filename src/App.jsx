import './App.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Downloads } from './components/Downloads';
import { About } from './components/About';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="site-wrapper">
      <Navbar />

      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Downloads />
        <About />
      </main>

      <Footer />
    </div>
  );
}

export default App;
