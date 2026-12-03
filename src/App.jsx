import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import IntroLoader from "./components/IntroLoader";

function App() {
  return (
    <div>
      <IntroLoader />
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
