import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Booking from "./pages/Booking";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main
        style={{
          // maxWidth: "1200px",
          margin: "auto",
          padding: "0 24px",
          minHeight: "60vh",
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/booking" element={<Booking/>}/>
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;