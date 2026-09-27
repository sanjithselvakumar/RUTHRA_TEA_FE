import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingBag, FaClock, FaCheckCircle, FaExclamationTriangle, FaTruck, FaLeaf, FaArrowRight } from 'react-icons/fa';
import { getMyOrdersApi } from '../api/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    const fetchOrders = async () => {
      try {
        const res = await getMyOrdersApi();
        if (res.success && Array.isArray(res.data)) {
          if (isMounted) setOrders(res.data);
        } else {
          if (isMounted) setError(res.message || 'Failed to fetch orders');
        }
      } catch (err) {
        if (isMounted) setError('Network error fetching orders');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchOrders();

    return () => { isMounted = false; };
  }, []);

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return <span className="badge badge-green" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><FaCheckCircle size={10} /> Delivered</span>;
      case 'shipped':
        return <span className="badge badge-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><FaTruck size={10} /> Shipped</span>;
      case 'processing':
        return <span className="badge badge-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><FaClock size={10} /> Processing</span>;
      case 'cancelled':
        return <span className="badge" style={{ backgroundColor: '#fff5f5', color: '#c53030', border: '1px solid #feb2b2', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><FaExclamationTriangle size={10} /> Cancelled</span>;
      default:
        return <span className="badge badge-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><FaClock size={10} /> Pending</span>;
    }
  };

  return (
    <main>
      {/* Header Banner */}
      <section className="page-header">
        <div className="container">
          <span className="section-label">ORDER HISTORY</span>
          <h1>My Orders</h1>
          <p>Track your past and current Ruthra Assam Tea orders.</p>
        </div>
      </section>

      {/* Orders List Section */}
      <section className="section-padding container" style={{ maxWidth: '900px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-text-muted)' }}>
            <p>Loading your orders from Ruthra database...</p>
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: '#c53030' }}>
            <p>{error}</p>
          </div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: '#fff', borderRadius: '12px', border: '1px solid var(--color-border)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <div style={{ width: '70px', height: '70px', backgroundColor: 'var(--color-bg-light)', borderRadius: '50%', color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', marginBottom: '1.25rem' }}>
              <FaShoppingBag />
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--color-primary)', marginBottom: '0.5rem' }}>No Orders Found</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem auto' }}>
              You haven't placed any orders with Ruthra Tea yet. Explore our fresh Assam tea collection to place your first order.
            </p>
            <Link to="/products" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaLeaf /> Explore Products
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {orders.map((order) => (
              <div key={order.id} style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid var(--color-border)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                {/* Order Header */}
                <div style={{ padding: '1.25rem 1.5rem', backgroundColor: 'var(--color-bg-light)', borderBottom: '1px solid var(--color-border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: '600' }}>Order Number</span>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--color-primary)', margin: 0 }}>{order.order_number}</h3>
                  </div>

                  <div>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: '600' }}>Date</span>
                    <p style={{ fontSize: '0.95rem', fontWeight: '600', margin: 0 }}>
                      {new Date(order.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                  </div>

                  <div>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: '600' }}>Total Amount</span>
                    <p style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--color-primary)', margin: 0 }}>
                      ₹{order.total_amount ? Number(order.total_amount).toFixed(2) : '0.00'}
                    </p>
                  </div>

                  <div>
                    {getStatusBadge(order.order_status)}
                  </div>
                </div>

                {/* Order Items */}
                <div style={{ padding: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '1rem' }}>Items in this order</h4>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {order.items && order.items.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: idx < order.items.length - 1 ? '0.75rem' : '0', borderBottom: idx < order.items.length - 1 ? '1px dashed var(--color-border)' : 'none' }}>
                        <div>
                          <p style={{ fontWeight: '600', color: 'var(--color-primary)', margin: 0, fontSize: '0.95rem' }}>
                            {item.product_name}
                          </p>
                          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                            {item.product_packaging} • Qty: {item.quantity} × ₹{Number(item.price).toFixed(2)}
                          </span>
                        </div>
                        <div style={{ fontWeight: '700', color: 'var(--color-primary)', fontSize: '0.95rem' }}>
                          ₹{Number(item.subtotal).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
