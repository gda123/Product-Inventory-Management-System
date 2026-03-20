import React, { useState, useEffect, useCallback } from 'react';
import { Plus, Search, SlidersHorizontal, ChevronLeft, ChevronRight, Package, TrendingUp, DollarSign, AlertCircle } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { productAPI } from '../services/api';
import Navbar from '../components/Navbar';
import ProductTable from '../components/ProductTable';
import ProductFormModal from '../components/ProductFormModal';
import ConfirmationModal from '../components/ConfirmationModal';
import ProductViewModal from '../components/ProductViewModal';

const StatCard = ({ icon: Icon, label, value, color, glow }) => (
  <div
    style={{
      background: '#111118',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 14,
      padding: '18px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
    }}
  >
    <div
      style={{
        width: 44, height: 44, borderRadius: 12,
        background: `${color}14`,
        border: `1px solid ${color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 0 16px ${color}20`,
        flexShrink: 0,
      }}
    >
      <Icon style={{ width: 20, height: 20, color }} />
    </div>
    <div>
      <p style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 3 }}>
        {label}
      </p>
      <p style={{ fontSize: 22, fontWeight: 700, color: 'rgba(255,255,255,0.92)' }}>{value}</p>
    </div>
  </div>
);

const SkeletonRow = () => (
  <tr>
    {[...Array(5)].map((_, i) => (
      <td key={i} style={{ padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="shimmer" style={{ height: 16, borderRadius: 8, width: i === 4 ? 80 : i === 1 ? 70 : '80%' }} />
      </td>
    ))}
  </tr>
);

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('created_at');
  const [order, setOrder] = useState('DESC');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, totalPages: 0, total: 0 });
  const [stats, setStats] = useState({ total: 0, totalValue: 0, lowStock: 0 });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);

  const categories = ['All', 'Electronics', 'Clothing', 'Home', 'Food', 'Beauty', 'Sports'];

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await productAPI.getAll({
        search,
        category,
        sortBy,
        order,
        page: pagination.page,
        limit: pagination.limit
      });
      const data = res.data.data;
      setProducts(data);
      const totalVal = data.reduce((sum, p) => sum + parseFloat(p.price) * parseInt(p.quantity), 0);
      const lowStk = data.filter(p => parseInt(p.quantity) < 10).length;
      setStats({
        total: res.data.pagination.total,
        totalValue: totalVal.toFixed(0),
        lowStock: lowStk,
      });
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, [search, category, sortBy, order, pagination.page, pagination.limit]);

  useEffect(() => {
    const delay = setTimeout(() => fetchProducts(), 400);
    return () => clearTimeout(delay);
  }, [fetchProducts]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (selectedProduct) {
        await productAPI.update(selectedProduct.id, formData);
        toast.success('Product updated!');
      } else {
        await productAPI.create(formData);
        toast.success('Product added!');
      }
      setIsFormOpen(false);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed');
    }
  };

  const handleDelete = async () => {
    try {
      await productAPI.delete(deleteId);
      toast.success('Product deleted');
      setIsDeleteOpen(false);
      fetchProducts();
    } catch {
      toast.error('Failed to delete product');
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(field);
      setOrder('ASC');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f' }}>
      <Navbar />
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
      />

      {/* Ambient glow orbs (decorative) */}
      <div style={{
        position: 'fixed', top: -200, left: '30%',
        width: 600, height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 16px', position: 'relative', zIndex: 1 }}>

        {/* Page Header */}
        <div
          className="animate-in"
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, marginBottom: 32 }}
        >
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#6366f1', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>
              ✦ Inventory Management
            </p>
            <h1 style={{ fontSize: 30, fontWeight: 800, color: 'rgba(255,255,255,0.95)', letterSpacing: '-0.02em', marginBottom: 6 }}>
              Product Inventory
            </h1>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.35)' }}>
              Manage, track, and optimize your product stock in real-time.
            </p>
          </div>
          <button
            onClick={() => { setSelectedProduct(null); setIsFormOpen(true); }}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 20px',
              borderRadius: 12,
              border: '1px solid rgba(99,102,241,0.4)',
              background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
              color: '#fff',
              fontSize: 14, fontWeight: 600, cursor: 'pointer',
              boxShadow: '0 0 24px rgba(99,102,241,0.35), inset 0 1px 0 rgba(255,255,255,0.1)',
              transition: 'all 0.2s', fontFamily: 'Inter, sans-serif',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(99,102,241,0.5), inset 0 1px 0 rgba(255,255,255,0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 24px rgba(99,102,241,0.35), inset 0 1px 0 rgba(255,255,255,0.1)'; }}
          >
            <Plus size={16} />
            Add Product
          </button>
        </div>

        {/* Stats Row */}
        <div
          className="animate-in"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 24 }}
        >
          <StatCard icon={Package} label="Total Products" value={stats.total} color="#6366f1" />
          <StatCard icon={DollarSign} label="Inventory Value" value={`$${parseInt(stats.totalValue).toLocaleString()}`} color="#10b981" />
          <StatCard icon={AlertCircle} label="Low Stock Items" value={stats.lowStock} color="#f59e0b" />
          <StatCard icon={TrendingUp} label="Categories" value={categories.length - 1} color="#a78bfa" />
        </div>

        {/* Search & Filter */}
        <div
          className="animate-in"
          style={{
            background: 'rgba(255,255,255,0.025)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 14,
            padding: '12px 16px',
            marginBottom: 16,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            alignItems: 'center',
          }}
        >
          {/* Search input */}
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'rgba(255,255,255,0.25)', pointerEvents: 'none' }} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                paddingLeft: 38, paddingRight: 14, paddingTop: 9, paddingBottom: 9,
                borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.04)',
                color: 'rgba(255,255,255,0.8)',
                fontSize: 13, outline: 'none',
                fontFamily: 'Inter, sans-serif',
                transition: 'all 0.15s',
                boxSizing: 'border-box',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.4)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.08)'; }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.07)'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          {/* Category filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <SlidersHorizontal style={{ width: 15, height: 15, color: 'rgba(255,255,255,0.3)' }} />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                padding: '9px 14px',
                borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.04)',
                color: 'rgba(255,255,255,0.7)',
                fontSize: 13, outline: 'none',
                fontFamily: 'Inter, sans-serif',
                cursor: 'pointer',
              }}
            >
              {categories.map(cat => (
                <option key={cat} value={cat} style={{ background: '#111118' }}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="animate-in">
          {loading ? (
            <div
              style={{
                background: '#111118',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 16, overflow: 'hidden',
                boxShadow: '0 4px 40px rgba(0,0,0,0.4)',
              }}
            >
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {['Product Name', 'Category', 'Price', 'Stock', 'Actions'].map((h) => (
                      <th key={h} style={{
                        padding: '10px 16px',
                        borderBottom: '1px solid rgba(255,255,255,0.06)',
                        background: 'rgba(255,255,255,0.02)',
                        fontSize: 11, fontWeight: 600,
                        color: 'rgba(255,255,255,0.3)',
                        textAlign: h === 'Actions' ? 'right' : 'left',
                        letterSpacing: '0.08em', textTransform: 'uppercase',
                      }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...Array(6)].map((_, i) => <SkeletonRow key={i} />)}
                </tbody>
              </table>
            </div>
          ) : (
            <ProductTable
              products={products}
              onView={(p) => { setSelectedProduct(p); setIsViewOpen(true); }}
              onEdit={(p) => { setSelectedProduct(p); setIsFormOpen(true); }}
              onDelete={(id) => { setDeleteId(id); setIsDeleteOpen(true); }}
              onSort={handleSort}
              sortBy={sortBy}
              order={order}
            />
          )}
        </div>

        {/* Pagination */}
        {!loading && pagination.totalPages > 1 && (
          <div
            className="animate-in"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, flexWrap: 'wrap', gap: 12 }}
          >
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
              Showing <b style={{ color: 'rgba(255,255,255,0.6)' }}>{(pagination.page - 1) * pagination.limit + 1}</b> – <b style={{ color: 'rgba(255,255,255,0.6)' }}>{Math.min(pagination.page * pagination.limit, pagination.total)}</b> of <b style={{ color: 'rgba(255,255,255,0.6)' }}>{pagination.total}</b>
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                disabled={pagination.page === 1}
                onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '7px 14px', borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.07)',
                  background: 'rgba(255,255,255,0.03)',
                  color: pagination.page === 1 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.6)',
                  fontSize: 13, fontWeight: 500, cursor: pagination.page === 1 ? 'not-allowed' : 'pointer',
                  fontFamily: 'Inter, sans-serif', transition: 'all 0.15s',
                }}
              >
                <ChevronLeft size={15} /> Prev
              </button>
              <button
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '7px 14px', borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.07)',
                  background: 'rgba(255,255,255,0.03)',
                  color: pagination.page >= pagination.totalPages ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.6)',
                  fontSize: 13, fontWeight: 500, cursor: pagination.page >= pagination.totalPages ? 'not-allowed' : 'pointer',
                  fontFamily: 'Inter, sans-serif', transition: 'all 0.15s',
                }}
              >
                Next <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer style={{
          padding: '48px 16px 32px',
          textAlign: 'center',
          marginTop: '40px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          color: 'rgba(255,255,255,0.25)',
          fontSize: '13px',
          letterSpacing: '0.02em',
        }}>
          Built with ❤️ by <strong style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>Gagan Deep Amla</strong>
        </footer>
      </main>

      {/* Modals */}
      <ProductFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedProduct}
      />
      <ConfirmationModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
        title="Delete Product"
        message="This action is permanent and cannot be undone. Are you sure you want to delete this product?"
      />
      <ProductViewModal
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        product={selectedProduct}
        onEdit={(p) => { setSelectedProduct(p); setIsFormOpen(true); }}
      />
    </div>
  );
};

export default Dashboard;
