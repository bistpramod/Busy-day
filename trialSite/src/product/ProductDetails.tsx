import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find(
    (product) => product.id === Number(id)
  );

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-xl bg-white p-8 md:grid-cols-2">

        {/* Product Image */}
        <div className="overflow-hidden rounded-xl">
          <img
            src={product.image}
            alt={product.title}
            className="h-full max-h-[600px] w-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-sm uppercase tracking-widest text-gray-400">
            {product.category}
          </p>

          <h1 className="mb-4 text-4xl font-bold text-gray-900">
            {product.title}
          </h1>

          <p className="mb-6 text-3xl font-bold text-amber-600">
            ${product.price}
          </p>

          <p className="mb-8 text-gray-600">
            This is the product description. You can add the actual
            description from your product data later.
          </p>

          <button className="rounded-lg bg-black py-4 text-white transition hover:bg-amber-600">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;