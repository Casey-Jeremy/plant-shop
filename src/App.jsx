// src/App.jsx

import { Routes, Route } from 'react-router-dom';

// Import shared components
import Header from './components/Header';

// Import page components
import LandingPage from './pages/LandingPage';
import ProductListPage from './pages/ProductListPage';
import ShoppingCartPage from './pages/ShoppingCartPage';

function App() {
  return (
    <div>
      {/* The Header appears on every page because it's outside the Routes */}
      <Header />
      
      {/* The Routes component switches between your pages */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/cart" element={<ShoppingCartPage />} />
      </Routes>
    </div>
  );
}

export default App;