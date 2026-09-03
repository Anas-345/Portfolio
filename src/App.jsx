import { useState } from "react";
import CustomCursor from "./components/CustomCursor.jsx";
import ThreeBackground from "./components/ThreeBackground.jsx";
import BackgroundFX from "./components/BackgroundFX.jsx";
import FloatingNavHUD from "./components/FloatingNavHUD.jsx";
import About from "./components/About.jsx";
import TechStack from "./components/TechStack.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";
import Toast from "./components/Toast.jsx";
import Hero from "./pages/Hero.jsx";

export default function App() {
  const [toast, setToast] = useState({ visible: false, message: "" });

  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => {
      setToast({ visible: false, message: "" });
    }, 3200);
  };

  return (
    <div className="relative min-h-screen bg-night selection:bg-cyan-500/30 selection:text-white">
      {/* Zero-Lag Ultra-Responsive Hardware-Accelerated Custom Cursor */}
      <CustomCursor />

      {/* 3D Three.js Galaxy & Constellation Universe Canvas */}
      <ThreeBackground />

      {/* Dynamic Aurora & Grid Ambient Background */}
      <BackgroundFX />

      {/* Futuristic Floating Section Navigation Island */}
      <FloatingNavHUD />

      {/* Toast Notification Provider */}
      <Toast
        visible={toast.visible}
        message={toast.message}
        onClose={() => setToast({ visible: false, message: "" })}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero onCopyEmail={showToast} />
        <About />
        <TechStack />
        <Experience />
        <Projects />
        <Contact onCopyEmail={showToast} />
      </main>

      {/* Footer & Quick Navigation */}
      <Footer />
      <BackToTop />
    </div>
  );
}
