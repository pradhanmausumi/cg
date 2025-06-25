import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Profile from './pages/profile';
import EditProfile from './pages/EditProfile';
import CouponList from './pages/CouponList';
import CreateProduct from './pages/CreateProduct';
import CreateCategory from './pages/CreateCategory';
import CreateServiceType from './pages/CreateServiceType';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';
import ViewServiceTypes from './pages/ViewServiceTypes';
import ViewCategories from './pages/ViewCategories';
import ViewProducts from './pages/ViewProducts';
import CreateCoupons from './pages/CreateCoupons';
import PrivateRoute from './components/PrivateRoute';
import EditServiceType from './pages/EditServiceType';
import EditCategory from './pages/EditCategory';
import EditProduct from './pages/EditProduct';
import EditCoupon from './pages/EditCoupon';
import CreateHospitalityType from './pages/CreateHospitalityType';
import ViewHospitalityTypes from './pages/ViewHospitalityTypes';
import EditHospitalityType from './pages/EditHospitalityType';

const App = () => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const syncToken = () => {
      const storedToken = localStorage.getItem('token');
      setToken(storedToken);
    };

    syncToken(); // initial load
    setLoading(false);

    window.addEventListener('storage', syncToken);
    const interval = setInterval(syncToken, 500);

    return () => {
      window.removeEventListener('storage', syncToken);
      clearInterval(interval);
    };
  }, []);

  if (loading) return null; // or show loading spinner

  return (
    <Routes>
      {/* Public route */}
      <Route
        path="/login"
        element={!token ? <Login setToken={setToken} /> : <Navigate to="/dashboard" replace />}
      />

      {/* Protected Routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<Layout setToken={setToken} />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="edit-profile" element={<EditProfile />} />
          <Route path="coupons" element={<CouponList />} />
          <Route path="product/create" element={<CreateProduct />} />
          <Route path="category/create" element={<CreateCategory />} />
          <Route path="service-type/create" element={<CreateServiceType />} />
          <Route path="service-types/view" element={<ViewServiceTypes />} />
          <Route path="categories" element={<ViewCategories />} />
          <Route path="product/view" element={<ViewProducts />} />
          <Route path="coupon/create" element={<CreateCoupons />} />
          <Route path="service-type/edit/:id" element={<EditServiceType />} />
          <Route path="/category/edit/:id" element={<EditCategory />} />
          <Route path="/product/edit/:id" element={<EditProduct />} />
          <Route path="/coupon/edit/:id" element={<EditCoupon />} />
          <Route path="/hospitality/create" element={<CreateHospitalityType />} />
          <Route path="/hospitality-types/view" element={<ViewHospitalityTypes />} />
          <Route path="/hospitality-types/edit/:id" element={<EditHospitalityType />} />
        </Route>
      </Route>

      {/* Root path redirect */}
      <Route path="/" element={<Navigate to={token ? '/dashboard' : '/login'} replace />} />

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to={token ? '/dashboard' : '/login'} replace />} />
    </Routes>
  );
};

export default App;
