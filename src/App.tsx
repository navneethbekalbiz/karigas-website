/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import shell components
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import MainFooter from './components/MainFooter';

// Import Pages
import HomePage from './pages/HomePage';
import PoojaRoomPortfolio from './pages/PoojaRoomPortfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState('ambient');
  
  const handleOpenBrief = () => {
    console.log("Contact requested");
  };

  return (
    <Router>
      <div className="relative min-h-screen bg-[var(--color-bg-primary)] text-[#111] overflow-x-hidden selection:bg-black selection:text-white">
        
        {/* Exquisite custom magnetic mouse cursor */}
        <CustomCursor />

        {/* App Navigation Header */}
        <Header onOpenBrief={handleOpenBrief} activeSection={activeSection} />

        {/* MAIN CONTENT WRAPPER */}
        <main id="main-content-layout">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/portfolio/pooja-room" element={<PoojaRoomPortfolio />} />
          </Routes>
        </main>

        {/* Global Footers */}
        <MainFooter />

      </div>
    </Router>
  );
}
