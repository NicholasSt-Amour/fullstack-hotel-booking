import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Client from './pages/Client';
import Navbar from './components/Navbar';
import HomePage from './pages/Homepage';
import RoleSelector from './components/RoleSelector';

import BookingPage from './pages/PaymentPage';
import AdminDashboard from './pages/AdminDashboard';
import Footer from './components/Footer';
import ChambreInfo from './pages/ChambreInfo';
import Reservation from './pages/Reservation';
import UpdateInfo from './pages/UpdateInfo'

function App() {
  return (
    <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/client" element={<Client />} />
      <Route path="/employee" element={<AdminDashboard />} />
      <Route path="/HomePage" element={<HomePage />} />
      <Route path="/PaymentPage" element={<BookingPage />} />
      <Route path="/login" element={<RoleSelector />} />
      <Route path="/Reservation/:id" element={<ChambreInfo/>} />
      <Route path="/Reservation" element={<Reservation/>} />
      <Route path="/Update" element={<UpdateInfo/>} />
    </Routes>
    <Footer />
  </Router>
  );
}

export default App;
