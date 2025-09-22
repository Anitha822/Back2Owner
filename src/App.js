import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginSignup from "./pages/LoginSignup";
import Home from "./pages/Home";
import LostItems from "./pages/LostItems";  // ✅ Import LostItems
import FoundItems from "./pages/FoundItems";
import ReportItem from "./pages/ReportItem";
import MyReports from "./pages/MyReports";
import About from './pages/About';
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from './pages/PrivacyPolicy';
import Contact from './pages/Contact';



import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/lostitems" element={<LostItems />} /> {/* ✅ Route for LostItems */}
        <Route path="/founditems" element={<FoundItems />} />
        <Route path="/report" element={<ReportItem />} /> {/* ✅ New route for reporting items */}
        <Route path="/myreports" element={<MyReports />} />
        <Route path="/about" element={<About />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/contact" element={<Contact />} />



      </Routes>

      <Footer />
    </>
  );
}

export default App;
