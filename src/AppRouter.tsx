import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import Homepage from "./pages/Hompage";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Projects from "./pages/Projects";
import ExperiencePage from "./pages/Experience";
import NotFound from "./pages/404";
import ScrollToTop from "./pages/ScrollToTop";
import ScrollAnimations from "./components/ScrollAnimations";
import Seo from "./components/Seo";
import Analytics from "./components/Analytics";

const After = React.lazy(() => import("./After"));

const AppRouter: React.FC = () => {
  return (
    <Router>
      <Seo />
      <ScrollToTop />
      <ScrollAnimations />
      <a className='skip-link' href='#main'>Skip to content</a>
      <div className='site-shell'>
        <Header />
        <main id='main' tabIndex={-1}>
          <Routes>
            <Route path="/after-hours" element={<React.Suspense fallback={<div className="hero wrap">After Hours</div>}><After /></React.Suspense>} />
            <Route path='/' element={<Homepage />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/about' element={<About />} />
            <Route path='/projects' element={<Projects />} />
            <Route path='/experience' element={<ExperiencePage />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <Analytics />
      </div>
    </Router>
  );
};

export default AppRouter;
