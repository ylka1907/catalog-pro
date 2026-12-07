import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#e3dfd5] bg-[#fffefa] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Изображение товара */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#eae6dc]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Информация о товаре */}
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#777b66]">
          {product.category}
        </span>

        <h3 className="mt-2 line-clamp-1 text-base font-semibold tracking-tight text-[#292923] transition-colors group-hover:text-[#626954]">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#77766d]">
          {product.description}
        </p>

        {/* Цена и кнопка */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#e3dfd5] pt-4 mt-5">
          <span className="text-lg font-semibold tabular-nums text-[#292923]">
            {product.price.toLocaleString("ru-RU")} ₽
          </span>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="shrink-0 rounded-lg bg-[#626954] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#4e5542] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#626954] cursor-pointer"
          >
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
