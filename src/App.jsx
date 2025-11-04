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
import CreateAdvertisement from './pages/CreateAdvertisement';
import ViewAdvertisements from './pages/ViewAdvertisement';
import EditAdvertisement from './pages/EditAdvertisement';

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    const syncToken = () => setToken(localStorage.getItem('token'));
    window.addEventListener('storage', syncToken);

    const interval = setInterval(syncToken, 500);

    return () => {
      window.removeEventListener('storage', syncToken);
      clearInterval(interval);
    };
  }, []);

  return (
    <Routes>
      {/* Public Route */}
      <Route
        path="/login"
        element={
          !token ? <Login setToken={setToken} /> : <Navigate to="/dashboard" replace />
        }
      />

      {/* Protected Routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<Layout setToken={setToken} />}>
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
          <Route path="/advertisement/create" element={<CreateAdvertisement />} />
          <Route path="/advertisements/view" element={<ViewAdvertisements />} />
          <Route path="/advertisement/edit/:id" element={<EditAdvertisement />} />


        </Route>
      </Route>

      {/* Root redirect */}
      <Route path="/" element={<Navigate to={token ? '/dashboard' : '/login'} replace />} />

      {/* Fallback route */}
      <Route path="*" element={<Navigate to={token ? '/dashboard' : '/login'} replace />} />
    </Routes>
  );
};

export default App;
