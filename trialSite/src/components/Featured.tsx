import ProductCard from "../props/ProductCardProps";
import { featuredProducts } from "../data/products";

function Featured() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div><p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-[#c96442]">The edit</p><h2 className="font-display text-4xl font-medium tracking-tight text-stone-950 sm:text-5xl">Made for everyday life.</h2></div>
        <p className="max-w-sm text-sm leading-6 text-stone-500">Four considered pieces. No endless scrolling, just excellent essentials selected for comfort, quality, and longevity.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featuredProducts.map((product, index) => <ProductCard key={product.title} {...product} index={index} />)}</div>
    </div>
  );
}

export default Featured;
