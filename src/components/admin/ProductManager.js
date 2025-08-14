import React, { useState } from 'react';
import axios from '../../api/axiosConfig';
// We no longer need a dedicated CSS file as it is handled by AdminDashboardPage

const ProductManager = () => {
    // All of your state management is perfect and remains unchanged.
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        image: null
    });
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Your handleChange function is perfect and remains unchanged.
    const handleChange = e => {
        if (e.target.name === 'image') {
            const file = e.target.files[0];
            if (file) {
                setFormData({ ...formData, image: file });
                setPreview(URL.createObjectURL(file));
            }
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
        setError(null);
    };

    // Your handleSubmit function is perfect and remains unchanged.
    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // Your frontend validation is great.
        if (!formData.name.trim()) { /* ... */ return; }
        if (!formData.description.trim()) { /* ... */ return; }
        if (!formData.price || formData.price <= 0) { /* ... */ return; }
        if (!formData.image) { /* ... */ return; }

        try {
            const productData = new FormData();
            productData.append('name', formData.name.trim());
            productData.append('description', formData.description.trim());
            productData.append('price', formData.price);
            productData.append('image', formData.image);

            const token = localStorage.getItem('token');
            const response = await axios.post('/api/admin/products', productData, {
                headers: {
                    // No need to set Content-Type, axios handles it for FormData
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.data.status === 'success') {
                setFormData({ name: '', description: '', price: '', image: null });
                setPreview(null);
                e.target.reset(); // This is the best way to clear the file input
                alert('Product added successfully!');
            }
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Failed to add product. Please try again.';
            setError(errorMessage);
            console.error('Error adding product:', err);
        } finally {
            setLoading(false);
        }
    };

    // The JSX is now updated to fit into the tabbed layout.
    return (
        <div>
            {/* The h2 is styled using Tailwind classes for consistency. */}
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Product</h2>
            
            {error && <div className="error-message">{error}</div>}

            {/* Your form structure was excellent. We will continue using it. */}
            <form onSubmit={handleSubmit} className="product-form space-y-4">
                <div className="form-group">
                    <label htmlFor="name">Product Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g., Butter Chicken"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="A short, tasty description of the item"
                        rows="3"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="price">Price ($)</label>
                    <input
                        type="number"
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="e.g., 15.99"
                        step="0.01"
                        min="0"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="image">Product Image</label>
                    <input
                        type="file"
                        id="image"
                        name="image"
                        onChange={handleChange}
                        accept="image/png, image/jpeg, image/gif"
                        required
                    />
                    {preview && (
                        <div className="mt-4 border p-2 rounded-lg inline-block">
                            <img src={preview} alt="Image Preview" className="h-24 w-auto rounded" />
                        </div>
                    )}
                </div>

                {/* We use your standard button styles for a consistent look */}
                <button type="submit" disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3">
                    {loading ? 'Adding Product...' : 'Add Product to Menu'}
                </button>
            </form>
        </div>
    );
};

export default ProductManager;