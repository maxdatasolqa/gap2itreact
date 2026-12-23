import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Program from './pages/Program';
import Contact from './pages/Contact';
import FAQ from './pages/Faq';
import JobHunt from './pages/JobHunt';
import Free from './pages/Free';

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about.html" element={<About />} />
        <Route path="/program.html" element={<Program />} />
        <Route path="/contact.html" element={<Contact />} />
        <Route path="/faq.html" element={<FAQ />} />
        <Route path="/jobhunt.html" element={<JobHunt />} />
         <Route path="/free.html" element={<Free />} />
      </Routes>
    </MainLayout>
  );
}