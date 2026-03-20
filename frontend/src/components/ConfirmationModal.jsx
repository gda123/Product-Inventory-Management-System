import React from 'react';
import { AlertTriangle } from 'lucide-react';

const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 70,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      <div
        className="animate-modal"
        style={{
          background: '#111118',
          border: '1px solid rgba(244,63,94,0.15)',
          borderRadius: '20px',
          width: '100%',
          maxWidth: '400px',
          overflow: 'hidden',
          boxShadow: '0 25px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(244,63,94,0.08)',
        }}
      >
        <div style={{ padding: '32px 28px', textAlign: 'center' }}>
          {/* Icon */}
          <div
            style={{
              width: 56, height: 56,
              borderRadius: '16px',
              background: 'rgba(244,63,94,0.1)',
              border: '1px solid rgba(244,63,94,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 20px',
              boxShadow: '0 0 20px rgba(244,63,94,0.1)',
            }}
          >
            <AlertTriangle style={{ width: 24, height: 24, color: '#f43f5e' }} />
          </div>

          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'rgba(255,255,255,0.92)', marginBottom: 8 }}>
            {title}
          </h3>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, marginBottom: 28 }}>
            {message}
          </p>

          <div style={{ display: 'flex', gap: 10 }}>
            <button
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
              onClick={onConfirm}
              style={{
                flex: 1, padding: '10px',
                borderRadius: '10px',
                border: '1px solid rgba(244,63,94,0.4)',
                background: 'linear-gradient(135deg, #f43f5e, #e11d48)',
                color: '#fff',
                fontSize: '14px', fontWeight: 600, cursor: 'pointer',
                boxShadow: '0 0 20px rgba(244,63,94,0.25)',
                transition: 'all 0.15s', fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 30px rgba(244,63,94,0.4)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 0 20px rgba(244,63,94,0.25)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Delete Product
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
