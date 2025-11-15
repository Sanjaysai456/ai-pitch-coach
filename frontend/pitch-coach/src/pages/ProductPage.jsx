import React from 'react';
import { useParams } from 'react-router-dom';
import ProductViewer from '../components/ProductViewer';
import { demoProduct } from '../data/demoProduct';

export default function ProductPage() {
  const { productId } = useParams();

  // For now, only support prod_01
  const product = productId === 'prod_01' ? demoProduct : null;

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#0F172A]">Product Not Found</h1>
          <p className="text-gray-600 mt-2">The requested product could not be found.</p>
        </div>
      </div>
    );
  }

  return <ProductViewer product={product} />;
}