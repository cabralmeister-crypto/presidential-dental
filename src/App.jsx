import Nav from "./components/Nav";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import Services from "./components/Services";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Social from "./components/Social";
import Visit from "./components/Visit";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <About />
        <Reviews />
        <Social />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
