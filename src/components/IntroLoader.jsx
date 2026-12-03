import { useEffect, useState } from "react";
import { Anchor, CircleDot, Lightbulb } from "lucide-react";
import "./IntroLoader.css";

function IntroLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="intro-loader">
      <div className="intro-icons">
        <Anchor />
        <CircleDot />
        <Lightbulb />
      </div>

      <h2>CULTRE BOAT</h2>
    </div>
  );
}

export default IntroLoader;