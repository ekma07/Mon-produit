import React from 'react';
import product from './product';

function Price() {
  return <p className="text-success fw-semibold mb-1">{product.price}</p>;
}

export default Price;
