import Navbar from "./common/Navbar";
import HeroSection from "./components/Hero";
import CustomCursor from "./components/CustomCursor";

const App = () => {
  return (
    <div className="relative">
      <CustomCursor />
      <Navbar />
      <HeroSection />
    </div>
  );
};

export default App;
