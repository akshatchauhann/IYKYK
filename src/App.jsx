import Navbar from "./common/Navbar";
import HeroSection from "./components/Hero";
import CustomCursor from "./components/CustomCursor";
import Home from "./components/Home";
import Footer from "./components/Footer";
const App = () => {
  return (
    <div className="relative">
      <CustomCursor />
      <Navbar />
      <HeroSection />
      <Home />
      <Footer />
    </div>
  );
};

export default App;
