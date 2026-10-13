type ProductCardProps = {
  image: string;
  title: string;
  category: string;
  price: number;
  index?: number;
};

const ProductCard = ({
  image,
  title,
  category,
  price,
  index = 0,
}: ProductCardProps) => (
  <article className="group">
    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-stone-100">
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      {index < 2 && (
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-700 backdrop-blur">
          {index === 0 ? "Bestseller" : "Just in"}
        </span>
      )}
      <button
        type="button"
        aria-label={`Add ${title} to cart`}
        className="absolute bottom-4 left-4 right-4 translate-y-2 rounded-full bg-stone-950 py-3 text-sm font-semibold text-white opacity-0 shadow-lg transition duration-300 hover:bg-[#c96442] group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100"
      >
        Add to cart
      </button>
    </div>
    <div className="flex items-start justify-between gap-3 px-1 pt-4">
      <div>
        <p className="text-xs uppercase tracking-[.15em] text-stone-400">
          {category}
        </p>
        <h3 className="mt-1 font-display text-xl font-medium text-stone-900">
          {title}
        </h3>
      </div>
      <p className="pt-5 text-sm font-semibold text-stone-800">${price}</p>
    </div>
  </article>
);

export default ProductCard;
