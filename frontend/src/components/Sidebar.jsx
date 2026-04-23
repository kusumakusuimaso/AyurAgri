import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { user } = useAuth();

    const menuItems = [
        { name: 'Marketplace', path: '/', roles: ['admin', 'user', 'subuser'] },
        { name: 'Add Product', path: '/add-product', roles: ['user'] },
        { name: 'Order History', path: '/orders', roles: ['user'] },
    ];

    return (
        <aside style={{ 
            width: 280, 
            background: 'var(--surface)', 
            height: 'calc(100vh - 74px)', 
            padding: '2.5rem 1.5rem',
            borderRight: '1px solid var(--border)',
            position: 'sticky',
            top: 74,
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{ marginBottom: '2rem', padding: '0 1rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Menu</span>
            </div>
            
            <nav style={{ flex: 1 }}>
                <ul style={{ listStyle: 'none' }}>
                    {menuItems.filter(item => item.roles.includes(user?.role)).map(item => (
                        <li key={item.path} style={{ marginBottom: '0.75rem' }}>
                            <NavLink 
                                to={item.path}
                                className="nav-link"
                                style={({ isActive }) => ({
                                    textDecoration: 'none',
                                    color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                                    background: isActive ? 'rgba(26, 60, 52, 0.06)' : 'transparent',
                                    fontWeight: isActive ? 700 : 500,
                                })}
                            >
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="card" style={{ padding: '1.25rem', background: 'var(--background)', border: 'none', boxShadow: 'none' }}>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>Need Help?</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Contact support for AyurAgri platform assistance.</div>
            </div>
        </aside>
    );
};

export default Sidebar;
