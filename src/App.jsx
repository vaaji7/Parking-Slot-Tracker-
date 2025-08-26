import React from 'react';
import Navbar from './components/Navbar.jsx';
import ParkingLot from './pages/ParkingLot.jsx';
import './styles/App.css';

// Root App component: renders Navbar and the ParkingLot page
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <ParkingLot />
      </main>
    </div>
  );
}
