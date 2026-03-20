import React, { useState, useEffect } from 'react';
import { X, Package } from 'lucide-react';

const inputStyle = (hasError) => ({
  width: '100%',
  padding: '9px 14px',
  borderRadius: '10px',
  border: hasError ? '1px solid rgba(244,63,94,0.5)' : '1px solid rgba(255,255,255,0.08)',
  background: hasError ? 'rgba(244,63,94,0.05)' : 'rgba(255,255,255,0.04)',
  color: 'rgba(255,255,255,0.9)',
  fontSize: '14px',
  outline: 'none',
  transition: 'all 0.15s',
  fontFamily: 'Inter, sans-serif',
});

const labelStyle = {
  display: 'block',
  fontSize: '12px',
  fontWeight: 600,
  color: 'rgba(255,255,255,0.4)',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  marginBottom: '6px',
};

const ProductFormModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({ name: '', category: '', price: '', quantity: '', description: '' });
  const [errors, setErrors] = useState({});

  const categories = ['Electronics', 'Clothing', 'Home', 'Food', 'Beauty', 'Sports'];

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({ name: '', category: '', price: '', quantity: '', description: '' });
    }
    setErrors({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.name || String(formData.name).trim().length < 3) newErrors.name = 'Name must be at least 3 characters';
    if (!formData.category) newErrors.category = 'Category is required';
    if (formData.price === '' || parseFloat(formData.price) < 0) newErrors.price = 'Valid price required';
    if (formData.quantity === '' || parseInt(formData.quantity) < 0) newErrors.quantity = 'Valid quantity required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit(formData);
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = 'rgba(99,102,241,0.5)';
    e.target.style.background = 'rgba(99,102,241,0.05)';
    e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)';
  };

  const handleBlur = (e) => {
    e.target.style.borderColor = 'rgba(255,255,255,0.08)';
    e.target.style.background = 'rgba(255,255,255,0.04)';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      <div
        className="animate-modal"
        style={{
          background: '#111118',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '20px',
          width: '100%',
          maxWidth: '500px',
          overflow: 'hidden',
          boxShadow: '0 25px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(99,102,241,0.1)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            background: 'rgba(99,102,241,0.03)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 40, height: 40, borderRadius: 12,
                background: 'rgba(99,102,241,0.12)',
                border: '1px solid rgba(99,102,241,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 16px rgba(99,102,241,0.1)',
                flexShrink: 0,
              }}
            >
              <Package style={{ width: 18, height: 18, color: '#a78bfa' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'rgba(255,255,255,0.92)', margin: 0 }}>
                {initialData ? 'Update Product' : 'New Product'}
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
                {initialData ? 'Edit product details below' : 'Fill in the details to add a new product'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              padding: '6px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.06)',
              background: 'transparent',
              color: 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              display: 'flex',
              transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label style={labelStyle}>Product Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={inputStyle(errors.name)}
              placeholder="e.g. Wireless Mechanical Keyboard"
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
            {errors.name && <p style={{ color: '#fb7185', fontSize: '11px', marginTop: 5, fontWeight: 500 }}>{errors.name}</p>}
          </div>

          <div>
            <label style={labelStyle}>Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              style={{ ...inputStyle(errors.category), cursor: 'pointer' }}
              onFocus={handleFocus}
              onBlur={handleBlur}
            >
              <option value="">Select a category...</option>
              {categories.map(cat => (
                <option key={cat} value={cat} style={{ background: '#16161f' }}>{cat}</option>
              ))}
            </select>
            {errors.category && <p style={{ color: '#fb7185', fontSize: '11px', marginTop: 5, fontWeight: 500 }}>{errors.category}</p>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={labelStyle}>Price ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                style={inputStyle(errors.price)}
                placeholder="0.00"
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
              {errors.price && <p style={{ color: '#fb7185', fontSize: '11px', marginTop: 5, fontWeight: 500 }}>{errors.price}</p>}
            </div>
            <div>
              <label style={labelStyle}>Quantity</label>
              <input
                type="number"
                min="0"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                style={inputStyle(errors.quantity)}
                placeholder="0"
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
              {errors.quantity && <p style={{ color: '#fb7185', fontSize: '11px', marginTop: 5, fontWeight: 500 }}>{errors.quantity}</p>}
            </div>
          </div>

          <div>
            <label style={labelStyle}>Description <span style={{ color: 'rgba(255,255,255,0.2)', textTransform:'none', letterSpacing:0 }}>(optional)</span></label>
            <textarea
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={{ ...inputStyle(false), resize: 'none' }}
              placeholder="Product description..."
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1, padding: '10px',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.08)',
                background: 'rgba(255,255,255,0.03)',
                color: 'rgba(255,255,255,0.5)',
                fontSize: '14px', fontWeight: 500, cursor: 'pointer',
                transition: 'all 0.15s', fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                flex: 1, padding: '10px',
                borderRadius: '10px',
                border: '1px solid rgba(99,102,241,0.4)',
                background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                color: '#fff',
                fontSize: '14px', fontWeight: 600, cursor: 'pointer',
                boxShadow: '0 0 20px rgba(99,102,241,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
                transition: 'all 0.15s', fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 30px rgba(99,102,241,0.5), inset 0 1px 0 rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 0 20px rgba(99,102,241,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              {initialData ? 'Save Changes' : '+ Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductFormModal;
