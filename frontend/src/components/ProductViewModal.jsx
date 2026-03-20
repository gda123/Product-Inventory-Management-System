import React from 'react';
import { X, Package, Tag, DollarSign, Layers, AlignLeft, Calendar } from 'lucide-react';

const categoryColors = {
  Electronics: { bg: 'rgba(99,102,241,0.12)', color: '#818cf8', border: 'rgba(99,102,241,0.25)' },
  Clothing:    { bg: 'rgba(236,72,153,0.12)', color: '#f472b6', border: 'rgba(236,72,153,0.25)' },
  Home:        { bg: 'rgba(20,184,166,0.12)', color: '#2dd4bf', border: 'rgba(20,184,166,0.25)' },
  Food:        { bg: 'rgba(245,158,11,0.12)', color: '#fbbf24', border: 'rgba(245,158,11,0.25)' },
  Beauty:      { bg: 'rgba(244,63,94,0.12)',  color: '#fb7185', border: 'rgba(244,63,94,0.25)' },
  Sports:      { bg: 'rgba(16,185,129,0.12)', color: '#34d399', border: 'rgba(16,185,129,0.25)' },
};

const Field = ({ icon: Icon, label, value, mono }) => (
  <div style={{
    display: 'flex', alignItems: 'flex-start', gap: 14,
    padding: '14px 0',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  }}>
    <div style={{
      width: 34, height: 34, borderRadius: 9, flexShrink: 0,
      background: 'rgba(99,102,241,0.08)',
      border: '1px solid rgba(99,102,241,0.15)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon style={{ width: 15, height: 15, color: '#818cf8' }} />
    </div>
    <div style={{ flex: 1 }}>
      <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 3 }}>
        {label}
      </p>
      <p style={{
        fontSize: 15, fontWeight: 500, color: 'rgba(255,255,255,0.88)',
        fontFamily: mono ? 'monospace' : 'Inter, sans-serif',
        lineHeight: 1.5,
      }}>
        {value || <span style={{ color: 'rgba(255,255,255,0.2)', fontStyle: 'italic', fontFamily: 'Inter, sans-serif', fontWeight: 400 }}>Not provided</span>}
      </p>
    </div>
  </div>
);

const ProductViewModal = ({ isOpen, onClose, product, onEdit }) => {
  if (!isOpen || !product) return null;

  const cat = categoryColors[product.category] || { bg: 'rgba(255,255,255,0.06)', color: '#aaa', border: 'rgba(255,255,255,0.1)' };
  const isLowStock = parseInt(product.quantity) < 10;
  const createdAt = product.created_at
    ? new Date(product.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : '—';

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 60,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
      background: 'rgba(0,0,0,0.75)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
    }}>
      <div className="animate-modal" style={{
        background: '#111118',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20,
        width: '100%', maxWidth: 480,
        overflow: 'hidden',
        boxShadow: '0 25px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(99,102,241,0.08)',
      }}>

        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'rgba(99,102,241,0.03)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'rgba(99,102,241,0.12)',
              border: '1px solid rgba(99,102,241,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 16px rgba(99,102,241,0.1)',
            }}>
              <Package style={{ width: 18, height: 18, color: '#a78bfa' }} />
            </div>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'rgba(255,255,255,0.92)', margin: 0 }}>
                Product Details
              </h3>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', margin: 0 }}>
                Read-only view · ID #{product.id}
              </p>
            </div>
          </div>
          <button onClick={onClose} style={{
            padding: 6, borderRadius: 8,
            border: '1px solid rgba(255,255,255,0.06)',
            background: 'transparent', color: 'rgba(255,255,255,0.4)',
            cursor: 'pointer', display: 'flex', transition: 'all 0.15s',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Category badge + Stock badge row */}
        <div style={{ padding: '16px 24px 4px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            background: cat.bg, color: cat.color, border: `1px solid ${cat.border}`,
            borderRadius: 8, padding: '4px 12px', fontSize: 12, fontWeight: 700,
          }}>
            {product.category}
          </span>
          <span style={{
            display: 'flex', alignItems: 'center', gap: 5,
            background: isLowStock ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)',
            color: isLowStock ? '#fbbf24' : '#34d399',
            border: `1px solid ${isLowStock ? 'rgba(245,158,11,0.25)' : 'rgba(16,185,129,0.25)'}`,
            borderRadius: 8, padding: '4px 12px', fontSize: 12, fontWeight: 700,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: isLowStock ? '#f59e0b' : '#10b981',
              boxShadow: isLowStock ? '0 0 6px rgba(245,158,11,0.6)' : '0 0 6px rgba(16,185,129,0.6)',
              display: 'inline-block',
            }} />
            {isLowStock ? 'Low Stock' : 'In Stock'}
          </span>
        </div>

        {/* Fields */}
        <div style={{ padding: '0 24px 8px' }}>
          <Field icon={Package}    label="Product Name" value={product.name} />
          <Field icon={DollarSign} label="Price"         value={`$${parseFloat(product.price).toFixed(2)}`} mono />
          <Field icon={Layers}     label="Quantity"      value={`${product.quantity} units`} />
          <Field icon={AlignLeft}  label="Description"   value={product.description} />
          <Field icon={Calendar}   label="Added On"      value={createdAt} />
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', gap: 10,
        }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '10px',
            borderRadius: 10, border: '1px solid rgba(255,255,255,0.08)',
            background: 'rgba(255,255,255,0.03)', color: 'rgba(255,255,255,0.5)',
            fontSize: 14, fontWeight: 500, cursor: 'pointer',
            transition: 'all 0.15s', fontFamily: 'Inter, sans-serif',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
          >
            Close
          </button>
          <button onClick={() => { onClose(); onEdit(product); }} style={{
            flex: 1, padding: '10px',
            borderRadius: 10,
            border: '1px solid rgba(99,102,241,0.4)',
            background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
            color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer',
            boxShadow: '0 0 20px rgba(99,102,241,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
            transition: 'all 0.15s', fontFamily: 'Inter, sans-serif',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 30px rgba(99,102,241,0.5), inset 0 1px 0 rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 0 20px rgba(99,102,241,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Edit Product
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductViewModal;
