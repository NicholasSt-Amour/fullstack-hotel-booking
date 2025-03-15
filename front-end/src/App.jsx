import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/Homepage';

import BookingPage from './pages/PaymentPage';
import AdminDashboard from './pages/AdminDashboard';
import Footer from './components/Footer';
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
       
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/PaymentPage" element={<BookingPage />} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
