import React from 'react';
import { Edit2, Trash2, ArrowUp, ArrowDown, Package, ChevronsUpDown, Eye } from 'lucide-react';

const categoryColors = {
  Electronics: { bg: 'rgba(99,102,241,0.12)', color: '#818cf8', border: 'rgba(99,102,241,0.25)' },
  Clothing:    { bg: 'rgba(236,72,153,0.12)', color: '#f472b6', border: 'rgba(236,72,153,0.25)' },
  Home:        { bg: 'rgba(20,184,166,0.12)', color: '#2dd4bf', border: 'rgba(20,184,166,0.25)' },
  Food:        { bg: 'rgba(245,158,11,0.12)', color: '#fbbf24', border: 'rgba(245,158,11,0.25)' },
  Beauty:      { bg: 'rgba(244,63,94,0.12)',  color: '#fb7185', border: 'rgba(244,63,94,0.25)' },
  Sports:      { bg: 'rgba(16,185,129,0.12)', color: '#34d399', border: 'rgba(16,185,129,0.25)' },
};

const ProductTable = ({ products, onEdit, onDelete, onView, onSort, sortBy, order }) => {
  const getSortIcon = (field) => {
    if (sortBy !== field) return <ChevronsUpDown size={13} className="opacity-30 ml-1" />;
    return order === 'ASC'
      ? <ArrowUp size={13} className="ml-1 text-indigo-400" />
      : <ArrowDown size={13} className="ml-1 text-indigo-400" />;
  };

  const colStyle = {
    color: 'rgba(255,255,255,0.35)',
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    padding: '10px 16px',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    background: 'rgba(255,255,255,0.02)',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  };

  return (
    <div
      style={{
        background: '#111118',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 4px 40px rgba(0,0,0,0.4)',
      }}
    >
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'auto', minWidth: '600px' }}>
        <thead>
          <tr>
            <th style={colStyle} onClick={() => onSort('name')}>
              <span className="flex items-center">Product Name {getSortIcon('name')}</span>
            </th>
            <th style={{ ...colStyle, cursor: 'default' }}>Category</th>
            <th style={colStyle} onClick={() => onSort('price')}>
              <span className="flex items-center">Price {getSortIcon('price')}</span>
            </th>
            <th style={colStyle} onClick={() => onSort('quantity')}>
              <span className="flex items-center">Stock {getSortIcon('quantity')}</span>
            </th>
            <th style={{ ...colStyle, textAlign: 'right', cursor: 'default' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ padding: '64px 24px', textAlign: 'center' }}>
                <div className="flex flex-col items-center gap-4">
                  <div
                    style={{
                      background: 'rgba(99,102,241,0.08)',
                      border: '1px solid rgba(99,102,241,0.15)',
                      borderRadius: '16px',
                      padding: '20px',
                    }}
                  >
                    <Package style={{ width: 32, height: 32, color: '#6366f1', opacity: 0.6 }} />
                  </div>
                  <div>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500, marginBottom: 4 }}>
                      No products found
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '13px' }}>
                      Try adjusting your search or filters
                    </p>
                  </div>
                </div>
              </td>
            </tr>
          ) : (
            products.map((product, index) => {
              const cat = categoryColors[product.category] || { bg: 'rgba(255,255,255,0.06)', color: '#aaa', border: 'rgba(255,255,255,0.1)' };
              const isLowStock = product.quantity < 10;

              return (
                <tr
                  key={product.id}
                  style={{
                    borderBottom: index < products.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.025)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  {/* Name */}
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500, fontSize: '14px' }}>
                      {product.name}
                    </span>
                  </td>

                  {/* Category */}
                  <td style={{ padding: '14px 16px' }}>
                    <span
                      style={{
                        background: cat.bg,
                        color: cat.color,
                        border: `1px solid ${cat.border}`,
                        borderRadius: '6px',
                        padding: '3px 10px',
                        fontSize: '12px',
                        fontWeight: 600,
                        letterSpacing: '0.02em',
                      }}
                    >
                      {product.category}
                    </span>
                  </td>

                  {/* Price */}
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ fontFamily: 'monospace', color: '#e2e8f0', fontWeight: 600, fontSize: '14px' }}>
                      ${parseFloat(product.price).toFixed(2)}
                    </span>
                  </td>

                  {/* Stock */}
                  <td style={{ padding: '14px 16px' }}>
                    <div className="flex items-center gap-2">
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          display: 'inline-block',
                          background: isLowStock ? '#f59e0b' : '#10b981',
                          boxShadow: isLowStock
                            ? '0 0 6px rgba(245,158,11,0.6)'
                            : '0 0 6px rgba(16,185,129,0.6)',
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontSize: '14px',
                          fontWeight: 500,
                          color: isLowStock ? '#fbbf24' : 'rgba(255,255,255,0.75)',
                        }}
                      >
                        {product.quantity}
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      gap: 8,
                    }}>
                      <button
                        onClick={() => onView(product)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 6,
                          padding: '5px 12px',
                          borderRadius: '8px',
                          border: '1px solid rgba(255,255,255,0.08)',
                          background: 'rgba(255,255,255,0.03)',
                          color: 'rgba(255,255,255,0.5)',
                          fontSize: '12px', fontWeight: 500, cursor: 'pointer',
                          transition: 'all 0.15s',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)';
                          e.currentTarget.style.color = '#a78bfa';
                          e.currentTarget.style.background = 'rgba(99,102,241,0.08)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                          e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                          e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                        }}
                      >
                        <Eye size={12} /> View
                      </button>
                      <button
                        onClick={() => onEdit(product)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 6,
                          padding: '5px 12px',
                          borderRadius: '8px',
                          border: '1px solid rgba(255,255,255,0.08)',
                          background: 'rgba(255,255,255,0.03)',
                          color: 'rgba(255,255,255,0.5)',
                          fontSize: '12px', fontWeight: 500, cursor: 'pointer',
                          transition: 'all 0.15s',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)';
                          e.currentTarget.style.color = '#a78bfa';
                          e.currentTarget.style.background = 'rgba(99,102,241,0.08)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                          e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                          e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                        }}
                      >
                        <Edit2 size={12} /> Edit
                      </button>
                      <button
                        onClick={() => onDelete(product.id)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 6,
                          padding: '5px 12px',
                          borderRadius: '8px',
                          border: '1px solid rgba(255,255,255,0.08)',
                          background: 'rgba(255,255,255,0.03)',
                          color: 'rgba(255,255,255,0.5)',
                          fontSize: '12px', fontWeight: 500, cursor: 'pointer',
                          transition: 'all 0.15s',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(244,63,94,0.4)';
                          e.currentTarget.style.color = '#fb7185';
                          e.currentTarget.style.background = 'rgba(244,63,94,0.08)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                          e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                          e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                        }}
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  </div>
  );
};

export default ProductTable;
