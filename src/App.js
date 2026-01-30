import logo from "./logo.svg";
import "./App.css";
import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Features from "./components/Features/Features.jsx";
import TopSpaces from "./components/Topspaces/Topspaces.jsx";
import TopColiving from "./components/Topcoliving/Topcoliving.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Partners from "./components/Partners/Partners.jsx";
import Experience from "./components/Experience/Experience.jsx";
import PropertyGallery from "./components/PropertyGallery/PropertyGallery.jsx";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Features />
      <TopColiving />
      <Experience />
      <PropertyGallery />
      <TopSpaces />
      <Partners />
      <Footer />
    </div>
  );
}

export default App;
