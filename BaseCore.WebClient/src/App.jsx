import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import ProtectedRoute from './components/ProtectedRoute';

// Admin layout & pages
import MainLayout from './components/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Users from './pages/Users';
import Categories from './pages/Categories';

// Customer layout & pages
import CustomerLayout from './components/CustomerLayout';
import Home from './pages/customer/Home';
import ProductDetail from './pages/customer/ProductDetail';
import Cart from './pages/customer/Cart';
import Checkout from './pages/customer/Checkout';
import Orders from './pages/customer/Orders';
import Profile from './pages/customer/Profile';
import Register from './pages/customer/Register';

// Public route (for login/register)
const PublicRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();
    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="sr-only">Loading...</span>
                </div>
            </div>
        );
    }
    if (isAuthenticated) {
        // Chuyển hướng dựa vào role
        const user = JSON.parse(localStorage.getItem('user'));
        if (user?.userType === 1) return <Navigate to="/" replace />;
        else return <Navigate to="/customer" replace />;
    }
    return children;
};

function AppRoutes() {
    return (
        <Routes>
            {/* Public routes */}
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

            {/* Admin routes (giữ nguyên như cũ) */}
            <Route path="/" element={
                <ProtectedRoute>
                    <MainLayout><Dashboard /></MainLayout>
                </ProtectedRoute>
            } />
            <Route path="/products" element={
                <ProtectedRoute>
                    <MainLayout><Products /></MainLayout>
                </ProtectedRoute>
            } />
            <Route path="/categories" element={
                <ProtectedRoute>
                    <MainLayout><Categories /></MainLayout>
                </ProtectedRoute>
            } />
            <Route path="/users" element={
                <ProtectedRoute adminOnly={true}>
                    <MainLayout><Users /></MainLayout>
                </ProtectedRoute>
            } />

            {/* Customer routes (có prefix /customer) */}
            <Route path="/customer" element={
                <ProtectedRoute>
                    <CustomerLayout><Home /></CustomerLayout>
                </ProtectedRoute>
            } />
            <Route path="/customer/product/:id" element={
                <ProtectedRoute>
                    <CustomerLayout><ProductDetail /></CustomerLayout>
                </ProtectedRoute>
            } />
            <Route path="/customer/cart" element={
                <ProtectedRoute>
                    <CustomerLayout><Cart /></CustomerLayout>
                </ProtectedRoute>
            } />
            <Route path="/customer/checkout" element={
                <ProtectedRoute>
                    <CustomerLayout><Checkout /></CustomerLayout>
                </ProtectedRoute>
            } />
            <Route path="/customer/orders" element={
                <ProtectedRoute>
                    <CustomerLayout><Orders /></CustomerLayout>
                </ProtectedRoute>
            } />
            <Route path="/customer/profile" element={
                <ProtectedRoute>
                    <CustomerLayout><Profile /></CustomerLayout>
                </ProtectedRoute>
            } />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

function App() {
    return (
        <Router>
            <AuthProvider>
                <CartProvider>
                    <AppRoutes />
                </CartProvider>
            </AuthProvider>
        </Router>
    );
}
export default App;
