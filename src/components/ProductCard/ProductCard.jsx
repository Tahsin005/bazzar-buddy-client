/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import { formatMoney } from '../../utils/format';

const ProductCard = ({ product, categoryText }) => {
  return (
    <article className="group card-surface flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md">
      <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="badge-soft max-w-full self-start truncate bg-stone-100 text-stone-600">
          {categoryText || 'Uncategorized'}
        </span>
        <h2 className="mt-3 line-clamp-1 text-base font-semibold text-stone-900">
          {product.name}
        </h2>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-stone-600">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="text-lg font-semibold tracking-tight text-stone-900">
            {formatMoney(product.price)}
          </span>
          <Link
            to={`/products/${product.id}`}
            className="shrink-0 text-sm font-semibold text-stone-900 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-900"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
};

export const ProductCardSkeleton = () => (
  <div className="card-surface overflow-hidden">
    <div className="aspect-[16/10] w-full animate-pulse bg-stone-100" />
    <div className="space-y-3 p-4">
      <div className="h-4 w-16 animate-pulse rounded-full bg-stone-100" />
      <div className="h-5 w-2/3 animate-pulse rounded bg-stone-100" />
      <div className="h-4 w-full animate-pulse rounded bg-stone-100" />
      <div className="h-4 w-4/5 animate-pulse rounded bg-stone-100" />
      <div className="flex items-center justify-between pt-3">
        <div className="h-6 w-16 animate-pulse rounded bg-stone-100" />
        <div className="h-4 w-20 animate-pulse rounded bg-stone-100" />
      </div>
    </div>
  </div>
);

export default ProductCard;
