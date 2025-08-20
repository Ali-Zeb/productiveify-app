// (Day 10) Import routing components
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// Import the Theme Provider
import { ThemeProvider } from './context/ThemeContext';
// Import pages
import Home from './pages/Home';
import About from './pages/About';
// Import components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
// Import styles - basic styling for the theme
import './App.css';

function App() {
  return (
    // (Day 6) Wrap the entire app in the ThemeProvider to give all components access to the theme
    <ThemeProvider>
      {/* (Day 10) Wrap the app in the Router to enable routing */}
      <Router>
        <div className="App">
          <Navbar /> {/* Navigation is visible on every page */}
          <main>
            {/* (Day 10) Define your routes. The correct component will render here based on the URL */}
            <Routes>
              <Route path="/" element={<Home />} /> {/* The home page */}
              <Route path="/about" element={<About />} /> {/* The about page */}
            </Routes>
          </main>
          <Footer /> {/* Footer is visible on every page */}
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;