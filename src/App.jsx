import { useState } from "react";
import CustomCursor from "./components/CustomCursor.jsx";
import BackgroundFX from "./components/BackgroundFX.jsx";
import FloatingNavHUD from "./components/Navbar/FloatingNavHUD.jsx";
import Toast from "./components/common/Toast.jsx";
import Hero from "./pages/Hero.jsx";
import About from "./pages/About.jsx";
import TechStack from "./pages/TechStack.jsx";
import Projects from "./pages/Projects.jsx";
import Contact from "./pages/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";

export default function App() {
  const [toast, setToast] = useState({ visible: false, message: "" });

  function showToast(message) {
    setToast({ visible: true, message });
    setTimeout(() => {
      setToast({ visible: false, message: "" });
    }, 3200);
  }

  return (
    <div className="relative min-h-screen bg-night selection:bg-rose-500/30 selection:text-white">

      <CustomCursor />

      <BackgroundFX />

      <FloatingNavHUD />

      <Toast
        visible={toast.visible}
        message={toast.message}
        onClose={() => setToast({ visible: false, message: "" })}
      />

      <main className="relative z-10">
        <Hero onCopyEmail={showToast} />
        <About />
        <TechStack />
        <Projects />
        <Contact onCopyEmail={showToast} />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
