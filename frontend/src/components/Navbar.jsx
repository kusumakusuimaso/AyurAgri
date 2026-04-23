import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass" style={{ 
            padding: '1rem 2.5rem', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            borderBottom: '1px solid rgba(26, 60, 52, 0.05)'
        }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ background: 'var(--primary)', width: 32, height: 32, borderRadius: '8px' }}></div>
                <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.03em' }}>AyurAgri</span>
                <span className="badge badge-normal" style={{ fontSize: '0.65rem', padding: '0.2rem 0.5rem' }}>Lite</span>
            </Link>

            <div className="flex" style={{ gap: '2rem', alignItems: 'center' }}>
                {user ? (
                    <>
                        <div className="flex" style={{ alignItems: 'center', gap: '1rem', borderRight: '1px solid var(--border)', paddingRight: '2rem' }}>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>{user.name}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{user.role}</div>
                            </div>
                            <div style={{ 
                                width: 40, 
                                height: 40, 
                                borderRadius: '12px', 
                                background: 'var(--secondary)', 
                                color: 'var(--primary)', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                fontWeight: 800,
                                fontSize: '1.1rem'
                            }}>
                                {user.name[0]}
                            </div>
                        </div>
                        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.6rem 1.25rem', fontSize: '0.8125rem' }}>Logout</button>
                    </>
                ) : (
                    <Link to="/login" className="btn btn-primary" style={{ padding: '0.6rem 1.25rem' }}>Login</Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
