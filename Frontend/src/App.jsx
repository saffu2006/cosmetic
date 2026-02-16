import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import AboutUs from './pages/AboutUs.jsx';
import FAQ from './pages/FAQ.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminManageUsers from './pages/AdminManageUsers.jsx';
import AdminManageProducts from './pages/AdminManageProducts.jsx';
import AdminAddProduct from './pages/AdminAddProduct.jsx';
import AdminProfile from './pages/AdminProfile.jsx';
import AdminManageAdmins from './pages/AdminManageAdmins.jsx';
import Perfumes from './pages/Perfumes.jsx';
import Moisturizers from './pages/Moisturizers.jsx';
import HairWax from './pages/HairWax.jsx';
import Lipsticks from './pages/Lipsticks.jsx';
import NailPolish from './pages/NailPolish.jsx';
import Eyeliners from './pages/Eyeliners.jsx';
import Cart from './pages/Cart.jsx';

function App() {
  // Clear any existing login session on app start
  React.useEffect(() => {
    localStorage.removeItem('currentUser');
  }, []);

  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/aboutus" element={<AboutUs />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/manage-users" element={<AdminManageUsers />} />
              <Route path="/admin/manage-products" element={<AdminManageProducts />} />
              <Route path="/admin/add-product" element={<AdminAddProduct />} />
              <Route path="/admin/manage-admins" element={<AdminManageAdmins />} />
              <Route path="/admin/profile" element={<AdminProfile />} />
              <Route path="/perfumes" element={<Perfumes />} />
              <Route path="/moisturizers" element={<Moisturizers />} />
              <Route path="/hairwax" element={<HairWax />} />
              <Route path="/lipsticks" element={<Lipsticks />} />
              <Route path="/nailpolish" element={<NailPolish />} />
              <Route path="/eyeliners" element={<Eyeliners />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </Router>
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
