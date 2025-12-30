
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { defaultLayout } from './layouts/default';
import './styles.css';

// Import pages
import homePage from './routes/route';

function App() {
  return (
    <BrowserRouter>
      <defaultLayout>
        <Routes>
          <Route path="/" element={<homePage />} />
        </Routes>
      </defaultLayout>
    </BrowserRouter>
  );
}

export default App;
