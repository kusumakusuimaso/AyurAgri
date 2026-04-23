import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

// Reliable fallback images from picsum.photos (always available, free)
const FALLBACKS = {
    Ayurveda: [
        'https://images.pexels.com/photos/6693655/pexels-photo-6693655.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/5938371/pexels-photo-5938371.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/4498176/pexels-photo-4498176.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    Agriculture: [
        'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?auto=compress&cs=tinysrgb&w=800',
    ]
};

let fallbackIndexes = { Ayurveda: 0, Agriculture: 0 };

const getFallback = (category) => {
    const list = FALLBACKS[category] || FALLBACKS['Agriculture'];
    const idx = fallbackIndexes[category] % list.length;
    fallbackIndexes[category]++;
    return list[idx];
};


const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [filter, setFilter] = useState('All');
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const { data } = await api.get('/products');
            setProducts(data);
        } catch (err) {
            console.error('Failed to fetch products');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            await api.delete(`/products/${id}`);
            setProducts(products.filter(p => p._id !== id));
        } catch (err) {
            alert('Delete failed');
        }
    };

    const handleOrder = async (product) => {
        try {
            await api.post('/orders', {
                products: [{ productId: product._id, name: product.name, price: product.price }],
                totalPrice: product.price
            });
            alert('Order placed successfully!');
        } catch (err) {
            alert('Failed to place order');
        }
    };

    if (loading) return <div className="flex-center" style={{ minHeight: '60vh' }}><h3 style={{ opacity: 0.5 }}>Loading Marketplace...</h3></div>;
    
    const filteredProducts = filter === 'All' 
        ? products 
        : products.filter(p => p.category === filter);

    return (
        <div>
            <header style={{ marginBottom: '3rem' }}>
                <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Marketplace</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Discover organic Ayurveda and Agriculture products.</p>
                    </div>
                    <div className="flex" style={{ gap: '1rem', marginTop: '1.5rem' }}>
                        {['All', 'Ayurveda', 'Agriculture'].map(cat => (
                            <button 
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`btn ${filter === cat ? 'btn-primary' : 'btn-outline'}`}
                                style={{ padding: '0.5rem 1.25rem' }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
                gap: '2rem' 
            }}>
                {filteredProducts.map(product => (
                    <article key={product._id} className="card flex-col" style={{ height: '100%' }}>
                        <div className="flex" style={{ justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <span className="badge badge-category">{product.category}</span>
                            <span className={`badge ${product.authenticity === 'Normal' ? 'badge-normal' : 'badge-suspicious'}`}>
                                {product.authenticity}
                            </span>
                        </div>

                        <img 
                            src={product.imageUrl || getFallback(product.category)} 
                            alt={product.name} 
                            className="product-image"
                            onError={(e) => { e.target.onerror = null; e.target.src = getFallback(product.category); }}
                        />
                        
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', lineHeight: 1.2 }}>{product.name}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem', marginBottom: '1.5rem', flex: 1 }}>
                            {product.description}
                        </p>
                        
                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }} className="flex">
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Price</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>${product.price}</div>
                            </div>
                            
                            <div className="flex" style={{ gap: '0.75rem' }}>
                                {user?.role === 'admin' && (
                                    <button onClick={() => handleDelete(product._id)} className="btn btn-outline" style={{ borderColor: 'var(--error)', color: 'var(--error)', padding: '0.5rem 1rem' }}>
                                        Delete
                                    </button>
                                )}
                                {user?.role === 'user' && (
                                    <button onClick={() => handleOrder(product)} className="btn btn-primary">
                                        Place Order
                                    </button>
                                )}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
            
            {filteredProducts.length === 0 && (
                <div className="card" style={{ textAlign: 'center', padding: '5rem', background: 'rgba(255,255,255,0.4)', borderStyle: 'dashed' }}>
                    <h3 style={{ opacity: 0.4 }}>No products found in {filter} category.</h3>
                    {user?.role === 'user' && <p style={{ marginTop: '1rem' }}><a href="/add-product" style={{ color: 'var(--primary)', fontWeight: 600 }}>Start by adding a product</a></p>}
                </div>
            )}
        </div>
    );
};

export default ProductList;
