import React from 'react'
import { useSelector } from 'react-redux';

function Magazin() {
  const { product: products, loading, error } = useSelector((state) => ({
    product: state.products.product,
    loading: state.products.loading,
    error: state.products.error
  }));

  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading products...</div>;
  }

  if (error) {
    return <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Our Products</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {products && products.map((item) => (
          <div key={item.id} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '15px', textAlign: 'center' }}>
            <img 
              src={item.thumbnail} 
              alt={item.title} 
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }} 
            />
            <h3 style={{ marginTop: '15px', marginBottom: '10px' }}>{item.title}</h3>
            <p style={{ color: 'red', fontWeight: 'bold' }}>${item.price}</p>
            <p style={{ color: '#666', fontSize: '14px' }}>{item.description}</p>
            <button style={{ marginTop: '15px', backgroundColor: '#DB4444', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Magazin
