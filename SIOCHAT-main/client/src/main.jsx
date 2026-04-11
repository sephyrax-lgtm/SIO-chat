import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client' 
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home.jsx';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} /> 
      <Route path="/App/:pseudo" element={<App />} /> 
    </Routes>
    </BrowserRouter> //
  </StrictMode>
)

export default App;
