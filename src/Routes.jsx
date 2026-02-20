import React from 'react';
import { Routes as RouterRoutes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import PhaserGame from './components/PhaserGame';

export default function Routes() {
  return (
    <div>
      <RouterRoutes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/game" element={<PhaserGame />} />
      </RouterRoutes>
    </div>
  );
}
