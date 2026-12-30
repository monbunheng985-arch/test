import { Routes, Route } from 'react-router'; // or 'react-router-dom'
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Places from './pages/Places.jsx';
import PlaceDetail from './pages/PlaceDetail.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="places" element={<Places />} />
        <Route path="places/:id" element={<PlaceDetail />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}