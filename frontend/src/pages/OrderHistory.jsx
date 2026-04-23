import React, { useState, useEffect } from 'react';
import api from '../services/api';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const { data } = await api.get('/orders');
            setOrders(data);
        } catch (err) {
            console.error('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading orders...</div>;

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Order History</h1>
            
            <div className="flex-col" style={{ gap: '1rem' }}>
                {orders.map(order => (
                    <div key={order._id} className="card">
                        <div className="flex" style={{ justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <div>
                                <div style={{ fontWeight: 600, fontSize: '1rem' }}>Order #{order._id.slice(-6)}</div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
                                    {new Date(order.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.25rem' }}>${order.totalPrice}</div>
                                <div className="badge badge-normal">Completed</div>
                            </div>
                        </div>
                        
                        <div style={{ borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1rem' }}>
                            <ul style={{ listStyle: 'none' }}>
                                {order.products.map((item, idx) => (
                                    <li key={idx} className="flex" style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span style={{ fontSize: '0.875rem' }}>{item.name}</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>${item.price}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
            
            {orders.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-light)' }}>
                    You haven't placed any orders yet.
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
