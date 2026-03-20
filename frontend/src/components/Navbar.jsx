import React from 'react';
import { Package, Bell } from 'lucide-react';

const Navbar = () => {
  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        backgroundColor: 'rgba(10, 10, 15, 0.9)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 56 }}>
          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 34, height: 34,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)',
                boxShadow: '0 0 16px rgba(99,102,241,0.45)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Package style={{ width: 18, height: 18, color: '#fff' }} />
            </div>
            <span
              style={{
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: '-0.01em',
                background: 'linear-gradient(135deg, #f0f0f5 0%, #c4b5fd 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              InventoryPro
            </span>
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#a78bfa',
                background: 'rgba(99,102,241,0.12)',
                border: '1px solid rgba(99,102,241,0.25)',
                borderRadius: 6,
                padding: '2px 8px',
              }}
            >
              Pro
            </span>
          </div>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              style={{
                width: 34, height: 34,
                borderRadius: 9,
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.04)',
                color: 'rgba(255,255,255,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)';
                e.currentTarget.style.color = '#a78bfa';
                e.currentTarget.style.background = 'rgba(99,102,241,0.06)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.35)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
              }}
            >
              <Bell style={{ width: 15, height: 15 }} />
            </button>
            <div
              style={{
                width: 34, height: 34,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
                boxShadow: '0 0 10px rgba(99,102,241,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                userSelect: 'none',
              }}
            >
              A
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
