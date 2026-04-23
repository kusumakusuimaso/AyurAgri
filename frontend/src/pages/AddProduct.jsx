import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: 'Ayurveda',
        description: '',
        imageUrl: ''
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/products', formData);
            navigate('/');
        } catch (err) {
            alert('Failed to add product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: 600 }}>
            <h1 style={{ marginBottom: '2rem' }}>Add New Product</h1>
            
            <div className="card">
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Product Name</label>
                        <input 
                            type="text" 
                            value={formData.name} 
                            onChange={(e) => setFormData({...formData, name: e.target.value})} 
                            required 
                        />
                    </div>
                    
                    <div className="flex" style={{ gap: '1.5rem' }}>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label>Price ($)</label>
                            <input 
                                type="number" 
                                value={formData.price} 
                                onChange={(e) => setFormData({...formData, price: e.target.value})} 
                                required 
                            />
                        </div>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label>Category</label>
                            <select 
                                value={formData.category} 
                                onChange={(e) => setFormData({...formData, category: e.target.value})}
                            >
                                <option value="Ayurveda">Ayurveda</option>
                                <option value="Agriculture">Agriculture</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="input-group">
                        <label>Description</label>
                        <textarea 
                            rows="4"
                            value={formData.description} 
                            onChange={(e) => setFormData({...formData, description: e.target.value})} 
                            required 
                        />
                    </div>

                    <div className="input-group">
                        <label>Image URL</label>
                        <input 
                            type="text" 
                            value={formData.imageUrl} 
                            onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} 
                            placeholder="https://images.unsplash.com/..."
                        />
                    </div>
                    
                    <div className="flex" style={{ gap: '1rem', marginTop: '1rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={loading}>
                            {loading ? 'Adding...' : 'Add Product'}
                        </button>
                        <button type="button" onClick={() => navigate('/')} className="btn btn-outline" style={{ flex: 1 }}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddProduct;
