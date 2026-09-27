import React, { useState, useEffect } from 'react';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import { fetchProductsFromApi } from '../data/products';
import { getCategoriesApi } from '../api/api';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [categories, setCategories] = useState(['ALL']);
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load Categories dynamically from PHP + MySQL
  useEffect(() => {
    let isMounted = true;
    getCategoriesApi().then(res => {
      if (isMounted && res.success && Array.isArray(res.data)) {
        const catNames = res.data.map(c => c.name);
        setCategories(['ALL', ...catNames]);
      }
    }).catch(err => {
      console.warn('Categories API fetch error:', err);
    });

    return () => { isMounted = false; };
  }, []);

  // Load Products dynamically from PHP + MySQL
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetchProductsFromApi(activeCategory)
      .then(data => {
        if (isMounted) {
          setProductList(data || []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, [activeCategory]);

  return (
    <main>
      {/* Header Banner */}
      <section className="page-header">
        <div className="container">
          <span className="section-label">ASSAM TEA COLLECTION</span>
          <h1>Our Tea Collection</h1>
          <p>
            Quality Assam tea crafted for every kind of tea lover. From everyday home blends to hotel specials and premium selections.
          </p>
        </div>
      </section>

      {/* Product List Section */}
      <section className="section-padding container">
        {/* Dynamic Category Filter Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '0.6rem 1.4rem', fontSize: '0.9rem' }}
            >
              {cat === 'ALL' ? 'All Blends' : cat}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--color-text-muted)' }}>
            <p>Loading products from Ruthra Tea Database...</p>
          </div>
        ) : productList.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--color-text-muted)' }}>
            <p>No products found in this category.</p>
          </div>
        ) : (
          <div className="products-grid">
            {productList.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
