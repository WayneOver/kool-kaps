import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Solar from "./pages/Solar";
import Fan from "./pages/Fan";
import Design from "./pages/Design";
import Eco from "./pages/Eco";
import Order from "./pages/Order";

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/solar" element={<PageWrapper><Solar /></PageWrapper>} />
        <Route path="/fan" element={<PageWrapper><Fan /></PageWrapper>} />
        <Route path="/design" element={<PageWrapper><Design /></PageWrapper>} />
        <Route path="/eco" element={<PageWrapper><Eco /></PageWrapper>} />
        <Route path="/order" element={<PageWrapper><Order /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
  <BrowserRouter>
  <ScrollToTop />
  <Navbar />
  <AnimatedRoutes />
</BrowserRouter>


  );
}
