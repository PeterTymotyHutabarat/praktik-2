import React from 'react';

function ProductCard({ name, price, isAvailable }) {
  const formatPrice = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <>
      <div
        style={{
          border: '2px solid #ccc',
          borderRadius: '8px',
          padding: '15px',
          width: '250px',
          backgroundColor: '#f9f9f9',
          boxShadow: '2px 2px 6px rgba(0,0,0,0.1)',
        }}
      >
        <h3>{name}</h3>
        {isAvailable ? (
          <p style={{ color: 'green', fontWeight: 'bold' }}>{formatPrice(price)}</p>
        ) : (
          <p style={{ color: 'gray', fontStyle: 'italic' }}>Stok Habis</p>
        )}
      </div>
    </>
  );
}

export default ProductCard;
