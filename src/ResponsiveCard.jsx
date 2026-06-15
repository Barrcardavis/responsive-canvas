import { useState, useEffect } from "react";

export default function ResponsiveCard() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // We use an empty dependency array because this effect should run only once
  // to set up the event listener. If we left it out, the listener would be added on every render.
  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", handleResize);

    // Cleanup removes the listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = windowSize.width < 768;

  const cardStyle = {
    padding: "40px",
    borderRadius: "12px",
    textAlign: "center",
    color: "white",
    background: isMobile ? "#0077cc" : "#22aa66",
    width: isMobile ? "90%" : "400px",
    margin: "40px auto",
    transition: "all 0.3s ease",
  };

  return (
    <div style={cardStyle}>
      <h2>Responsive Card</h2>
      <p>Width: {windowSize.width}px</p>
      <p>Height: {windowSize.height}px</p>
      <p>Mode: {isMobile ? "Mobile" : "Desktop"}</p>
    </div>
  );
}
