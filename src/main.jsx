import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import './index.css';
import App from './App.jsx';

import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import Dashboard from './pages/Dashboard/Dashboard.jsx';
import DashboardHome from './pages/Dashboard/DashboardHome.jsx';
import Home from './pages/Home/Home.jsx';
import About from './pages/About/About.jsx';
import Products from './pages/Products/Products.jsx';
import AddProducts from './pages/AddProducts/AddProducts.jsx';
import Contact from './pages/Contact/Contact.jsx';
import ChangePassword from './pages/ChangePassword/ChangePassword.jsx';
import EditProfile from './pages/EditProfile/EditProfile.jsx';
import Deposit from './pages/Deposit/Deposit.jsx';
import MyPurchasedProducts from './pages/MyPurchasedProducts/MyPurchasedProducts.jsx';
import MyListings from './pages/MyListings/MyListings.jsx';
import Transactions from './pages/Transactions/Transactions.jsx';
import Register from './pages/Register/Register.jsx';
import Login from './pages/Login/Login.jsx';
import ProductDetails from './pages/ProductDetails/ProductDetails.jsx';
import EditProducts from './pages/EditProducts/EditProducts.jsx';

import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute.jsx';
import GuestRoute from './components/GuestRoute/GuestRoute.jsx';
import ErrorPage from './pages/ErrorPage/ErrorPage.jsx';
import { AuthProvider } from './context/AuthContext.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'products', element: <Products /> },
      { path: 'products/:id', element: <ProductDetails /> },
      { path: 'product-details', element: <Navigate to="/products" replace /> },
      {
        path: 'add-products',
        element: (
          <ProtectedRoute>
            <AddProducts />
          </ProtectedRoute>
        ),
      },
      {
        path: 'edit-products/:id',
        element: (
          <ProtectedRoute>
            <EditProducts />
          </ProtectedRoute>
        ),
      },
      { path: 'contact', element: <Contact /> },
      {
        path: 'register',
        element: (
          <GuestRoute>
            <Register />
          </GuestRoute>
        ),
      },
      {
        path: 'login',
        element: (
          <GuestRoute>
            <Login />
          </GuestRoute>
        ),
      },
      {
        path: 'dashboard',
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <DashboardHome /> },
          { path: 'profile/change-password', element: <ChangePassword /> },
          { path: 'profile/edit-profile', element: <EditProfile /> },
          { path: 'profile/deposit', element: <Deposit /> },
          { path: 'profile/transactions', element: <Transactions /> },
          { path: 'my-purchased-products', element: <MyPurchasedProducts /> },
          { path: 'my-listings', element: <MyListings /> },
          { path: 'my-shortlisted-products', element: <Navigate to="/dashboard/my-listings" replace /> },
          { path: '*', element: <Navigate to="/dashboard" replace /> },
        ],
      },
      { path: '*', element: <ErrorPage /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
