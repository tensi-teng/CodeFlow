import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">

      <Navbar />
      <Hero />
      <About />
      <Features />
      <Services />
      <Pricing />
      <Testimonials />
      <Footer />
      
      </div>

  );
};

export default App;
  