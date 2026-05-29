import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Portfolio from "./pages/Portfolio";
import Internship from "./pages/Internship";
import Contact from "./pages/Contact";
import ProductDetail from "./pages/ProductDetail";
import Awards from "./pages/Awards";
import ThankYou from "./pages/ThankYou";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="internship" element={<Internship />} />
        <Route path="contact" element={<Contact />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="awards" element={<Awards />} />
        <Route path="thank-you" element={<ThankYou />} />
      </Route>
    </Routes>
  );
}
