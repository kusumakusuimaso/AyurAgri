import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductList from './pages/ProductList';
import AddProduct from './pages/AddProduct';
import OrderHistory from './pages/OrderHistory';

// Protected Route Component
const PrivateRoute = ({ children, roles }) => {
    const { user } = useAuth();
    
    if (!user) {
        return <Navigate to="/login" />;
    }

    if (roles && !roles.includes(user.role)) {
        return <Navigate to="/" />;
    }

    return children;
};

const Layout = ({ children }) => {
    const { user } = useAuth();
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div style={{ display: 'flex', flex: 1 }}>
                {user && <Sidebar />}
                <main style={{ 
                    flex: 1, 
                    padding: '2rem', 
                    maxWidth: '1200px', 
                    margin: '0 auto',
                    width: '100%'
                }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                <Route path="/" element={
                    <PrivateRoute>
                        <Layout><ProductList /></Layout>
                    </PrivateRoute>
                } />
                
                <Route path="/add-product" element={
                    <PrivateRoute roles={['user']}>
                        <Layout><AddProduct /></Layout>
                    </PrivateRoute>
                } />
                
                <Route path="/orders" element={
                    <PrivateRoute roles={['user']}>
                        <Layout><OrderHistory /></Layout>
                    </PrivateRoute>
                } />
                
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    );
}

export default App;
