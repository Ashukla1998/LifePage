import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar.jsx';
import Navigation from './components/navigation.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Footer from './components/footer.jsx';
import Abroad from './pages/Abroad.jsx';
import Plan from './pages/Plan.jsx';
function App() {
  return (
    <Router>
      <Navbar />
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/abroad" element={<Abroad />} />
        <Route path="/plan" element={<Plan />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
