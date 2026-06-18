import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Nav from "./components/layout/Nav";
import Footer from "./components/layout/Footer";
import ScrollProgress from "./components/layout/ScrollProgress";
import IntroAnimation from "./components/ui/IntroAnimation";
import ChatWidget from "./components/ui/ChatWidget";
import { ThemeProvider } from "./contexts/ThemeContext";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Certificates from "./pages/Certificates";
import Contact from "./pages/Contact";

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </motion.div>
    </AnimatePresence>
  );
}

function AppContent() {
  const isIntroSeen =
    typeof window !== "undefined" && sessionStorage.getItem("intro-seen");

  const [introComplete, setIntroComplete] = useState(!!isIntroSeen);
  const [showIntro, setShowIntro] = useState(!isIntroSeen);

  const handleIntroComplete = () => {
    sessionStorage.setItem("intro-seen", "true");
    setIntroComplete(true);
    setTimeout(() => setShowIntro(false), 900);
  };

  return (
    <>
      <ScrollProgress />
      <AnimatePresence>
        {showIntro && !introComplete && (
          <IntroAnimation key="intro" onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>
      {introComplete && (
        <>
          <Nav />
          <AnimatedRoutes />
          <ChatWidget />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}