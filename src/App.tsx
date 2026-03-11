import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="shop" element={<ShopPage />} />
          <Route path="maschinen" element={<ShopPage category="Maschinen" />} />
          <Route path="bohnen" element={<ShopPage category="Bohnen & Pads" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
