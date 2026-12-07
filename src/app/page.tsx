"use client";

import { useEffect, useState, useMemo, type FormEvent } from "react";
import type { Product } from "@/data/products";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import AuthModal from "@/components/AuthModal";
import AdminModal from "@/components/AdminModal";

interface CartItem {
  product: Product;
  quantity: number;
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [sortOrder, setSortOrder] = useState("default");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartLoaded, setIsCartLoaded] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderSuccess, setIsOrderSuccess] = useState(false);
  const [completedOrderTotal, setCompletedOrderTotal] = useState(0);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<string | null>(null);
  const [productList, setProductList] = useState<Product[]>(products);
  const [isProductsLoaded, setIsProductsLoaded] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    const savedCart = localStorage.getItem("catalogpro-cart");

    if (savedCart) {
      try {
        const parsedCart: CartItem[] = JSON.parse(savedCart);

        if (Array.isArray(parsedCart)) {
          setCart(parsedCart);
        }
      } catch {
        console.error("Не удалось загрузить корзину");
      }
    }

    setIsCartLoaded(true);
  }, []);

  useEffect(() => {
    if (!isCartLoaded) return;

    localStorage.setItem("catalogpro-cart", JSON.stringify(cart));
  }, [cart, isCartLoaded]);

  useEffect(() => {
    const savedProducts = localStorage.getItem("catalogpro-products");

    if (savedProducts) {
      try {
        const parsedProducts: Product[] = JSON.parse(savedProducts);

        if (Array.isArray(parsedProducts)) {
          setProductList(parsedProducts);
        }
      } catch {
        console.error("Не удалось загрузить каталог товаров");
      }
    }

    setIsProductsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isProductsLoaded) return;

    localStorage.setItem("catalogpro-products", JSON.stringify(productList));
  }, [productList, isProductsLoaded]);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const handleAddProduct = (newProduct: Omit<Product, "id">) => {
    setProductList((prevProducts) => {
      const nextId =
        Math.max(0, ...prevProducts.map((product) => product.id)) + 1;
      return [...prevProducts, { ...newProduct, id: nextId }];
    });
  };

  const handleDeleteProduct = (id: number) => {
    setProductList((prevProducts) =>
      prevProducts.filter((product) => product.id !== id),
    );
  };

  const handleAddToCart = (productToAdd: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.product.id === productToAdd.id,
      );

      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prevCart, { product: productToAdd, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId: number) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.product.id !== productId),
    );
  };

  const handleUpdateQuantity = (productId: number, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const handleCheckoutSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (cart.length === 0) return;

    setCompletedOrderTotal(totalPrice);
    setCart([]);
    setIsOrderSuccess(true);
  };

  const categories = useMemo(() => {
    const unique = new Set(productList.map((product) => product.category));
    return ["Все", ...Array.from(unique)];
  }, [productList]);

  const filteredProducts = useMemo(() => {
    const result = productList.filter((product) => {
      const matchesCategory =
        selectedCategory === "Все" || product.category === selectedCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sortOrder === "asc") {
      return result.slice().sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "desc") {
      return result.slice().sort((a, b) => b.price - a.price);
    }

    return result;
  }, [productList, search, selectedCategory, sortOrder]);

  return (
    <main className="min-h-screen bg-[#f8f7f4]">
      <header className="sticky top-0 z-40 border-b border-[#e3dfd5] bg-[#f4f1ea]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          {/* Логотип */}
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#626954] text-sm font-semibold text-white">
              C
            </div>

            <div>
              <h1 className="text-xl font-semibold tracking-tight text-[#292923]">
                CatalogPro
              </h1>
              <p className="text-xs tracking-wide text-[#77766d]">
                Дизайнерская мебель
              </p>
            </div>
          </a>

          {/* Навигация */}
          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#catalog"
              className="text-sm text-[#62625a] transition-colors hover:text-[#626954]"
            >
              Каталог
            </a>
            <a
              href="#about"
              className="text-sm text-[#62625a] transition-colors hover:text-[#626954]"
            >
              О магазине
            </a>
          </nav>

          {/* Действия пользователя */}
          <div className="flex items-center gap-2 sm:gap-3">
            {user ? (
              <div className="flex items-center gap-2">
                <span className="hidden text-sm font-medium text-[#292923] sm:inline">
                  {user}
                </span>
                <button
                  onClick={() => setUser(null)}
                  className="text-xs text-[#77766d] transition-colors hover:text-red-600"
                >
                  Выйти
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthOpen(true)}
                className="rounded-full border border-[#d9d4c9] px-4 py-2 text-sm text-[#292923] transition-colors hover:bg-white"
              >
                Войти
              </button>
            )}

            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 rounded-full bg-[#292923] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#626954]"
            >
              Корзина
              {totalItems > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs text-[#292923]">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsAdminOpen(true)}
              className="hidden text-sm text-[#77766d] transition-colors hover:text-[#292923] lg:block"
            >
              Админ-панель
            </button>
          </div>
        </div>
      </header>

      {/* Главный экран */}
      <section className="bg-[#eae6dc]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:py-20">
          {/* Текстовая часть */}
          <div className="max-w-xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-[#777b66]">
              Furniture · Interior · Design
            </p>

            <h2 className="text-4xl font-medium leading-tight tracking-tight text-[#292923] sm:text-5xl lg:text-6xl">
              Пространство,
              <br />
              в котором хочется
              <br />
              <span className="font-serif italic">жить.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#77766d]">
              Коллекция дизайнерской мебели, в которой сочетаются эстетика,
              комфорт и внимание к деталям.
            </p>

            <a
              href="#catalog"
              className="mt-8 inline-flex items-center gap-4 rounded-full bg-[#626954] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#4e5542]"
            >
              Смотреть каталог
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Изображение */}
          {productList[0] && (
            <div className="relative">
              <img
                src={productList[0].image}
                alt="Дизайнерская мебель"
                className="h-[320px] w-full rounded-sm object-cover sm:h-[420px] md:h-[480px]"
              />

              <div className="absolute bottom-5 left-5 bg-[#f4f1ea]/90 px-5 py-3 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-widest text-[#77766d]">
                  CatalogPro Collection
                </p>
                <p className="mt-1 text-sm font-medium text-[#292923]">
                  Дизайн для жизни
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <div id="catalog" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-12">
          {/* Заголовок каталога */}
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#777b66]">
                Discover our collection
              </p>

              <h2 className="text-3xl font-medium tracking-tight text-[#292923] sm:text-4xl">
                Наша коллекция
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#77766d] sm:text-base">
                Тщательно отобранная мебель для вашего пространства.
              </p>
            </div>

            <p className="text-sm text-[#77766d]">
              Найдено товаров:{" "}
              <span className="font-semibold text-[#292923]">
                {filteredProducts.length}
              </span>
            </p>
          </div>

          {/* Поиск и сортировка */}
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Найти предмет мебели..."
                className="w-full rounded-lg border border-[#e3dfd5] bg-[#fffefa] px-5 py-3.5 pr-12 text-sm text-[#292923] placeholder:text-[#99958b] outline-none transition-all focus:border-[#626954] focus:ring-2 focus:ring-[#626954]/10"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Очистить поиск"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-[#99958b] transition-colors hover:text-[#292923]"
                >
                  ×
                </button>
              )}
            </div>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="rounded-lg border border-[#e3dfd5] bg-[#fffefa] px-5 py-3.5 text-sm text-[#292923] outline-none transition-colors focus:border-[#626954] md:w-56"
            >
              <option value="default">По умолчанию</option>
              <option value="asc">Сначала дешевле</option>
              <option value="desc">Сначала дороже</option>
            </select>
          </div>

          {/* Категории */}
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-sm transition-all ${
                  selectedCategory === category
                    ? "border-[#626954] bg-[#626954] text-white"
                    : "border-[#e3dfd5] bg-[#fffefa] text-[#62625a] hover:border-[#626954] hover:text-[#626954]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          /* Пустое состояние */
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#d9d4c9] bg-[#fffefa] px-5 py-20 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#eae6dc]">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-[#777b66]"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>
            </div>

            <h3 className="text-xl font-medium text-[#292923]">
              Ничего не найдено
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#77766d]">
              По вашему запросу товаров нет. Попробуйте изменить поисковую фразу
              или выбрать другую категорию.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("Все");
              }}
              className="mt-6 rounded-full bg-[#626954] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#4e5542]"
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          /* Сетка товаров */
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>

      {/* О магазине */}
      <section id="about" className="border-t border-[#e3dfd5] bg-[#eae6dc]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[#777b66]">
              About CatalogPro
            </p>

            <h2 className="max-w-lg text-3xl font-medium leading-tight tracking-tight text-[#292923] sm:text-4xl">
              Мебель, которая
              <br />
              <span className="font-serif italic">создаёт атмосферу.</span>
            </h2>
          </div>

          <div className="max-w-xl">
            <p className="text-base leading-relaxed text-[#62625a]">
              CatalogPro — коллекция дизайнерской мебели для тех, кто ценит
              гармонию формы, функциональность и внимание к деталям.
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#62625a]">
              Мы верим, что предметы интерьера — это не просто вещи. Они
              помогают создавать пространство, в котором приятно проводить
              время, отдыхать и вдохновляться.
            </p>

            <a
              href="#catalog"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#626954] pb-2 text-sm font-medium text-[#626954] transition-colors hover:text-[#4e5542]"
            >
              Открыть коллекцию
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Подвал сайта */}
      <footer className="bg-[#292923] text-[#f4f1ea]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
            <div>
              <a href="#" className="text-2xl font-semibold tracking-tight">
                CatalogPro
              </a>

              <p className="mt-2 text-sm text-[#aaa99f]">Дизайнерская мебель</p>
            </div>

            <div className="flex flex-col gap-3 text-sm text-[#c5c3b9]">
              <a href="#catalog" className="transition-colors hover:text-white">
                Каталог
              </a>

              <a href="#about" className="transition-colors hover:text-white">
                О магазине
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-[#aaa99f] sm:flex-row sm:items-center sm:justify-between">
            <p>© {currentYear} CatalogPro. Все права защищены.</p>
            <p>Мебель для пространства вашей жизни.</p>
          </div>
        </div>
      </footer>

      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-50 flex justify-end bg-[#292923]/40 backdrop-blur-sm"
        >
          {/* Панель корзины */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-[460px] flex-col bg-[#f8f7f4] shadow-2xl"
          >
            {/* Заголовок */}
            <div className="flex items-center justify-between border-b border-[#e3dfd5] px-6 py-6 sm:px-8">
              <div>
                <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#777b66]">
                  Your selection
                </p>

                <h3 className="text-2xl font-medium tracking-tight text-[#292923]">
                  Корзина
                  <span className="ml-2 text-base font-normal text-[#99958b]">
                    ({totalItems})
                  </span>
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Закрыть корзину"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e3dfd5] text-2xl text-[#77766d] transition-colors hover:bg-[#eae6dc] hover:text-[#292923]"
              >
                ×
              </button>
            </div>

            {/* Содержимое корзины */}
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6 sm:px-8">
              {cart.length === 0 ? (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#eae6dc]">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      className="text-[#777b66]"
                    >
                      <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
                      <circle cx="10" cy="21" r="1" />
                      <circle cx="18" cy="21" r="1" />
                    </svg>
                  </div>

                  <h4 className="text-xl font-medium text-[#292923]">
                    Здесь пока пусто
                  </h4>

                  <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-[#77766d]">
                    Вы ещё не добавили товары. Самое время найти что-нибудь
                    особенное.
                  </p>

                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-7 rounded-full bg-[#626954] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#4e5542]"
                  >
                    Перейти к покупкам
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 border-b border-[#e3dfd5] pb-5"
                  >
                    {/* Фото товара */}
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-[#eae6dc]">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Информация о товаре */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#777b66]">
                          {item.product.category}
                        </p>

                        <h4 className="mt-1 truncate text-sm font-medium text-[#292923]">
                          {item.product.name}
                        </h4>

                        <p className="mt-1 text-sm font-semibold tabular-nums text-[#292923]">
                          {(item.product.price * item.quantity).toLocaleString(
                            "ru-RU",
                          )}{" "}
                          ₽
                        </p>
                      </div>

                      {/* Управление количеством */}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateQuantity(item.product.id, -1)
                            }
                            aria-label="Уменьшить количество"
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d9d4c9] text-[#62625a] transition-colors hover:bg-[#eae6dc]"
                          >
                            −
                          </button>

                          <span className="w-4 text-center text-sm font-medium tabular-nums text-[#292923]">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateQuantity(item.product.id, 1)
                            }
                            aria-label="Увеличить количество"
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d9d4c9] text-[#62625a] transition-colors hover:bg-[#eae6dc]"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveFromCart(item.product.id)}
                          className="text-xs text-[#99958b] transition-colors hover:text-red-600"
                        >
                          Удалить
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Итоговая стоимость */}
            {cart.length > 0 && (
              <div className="border-t border-[#e3dfd5] bg-[#fffefa] px-6 py-6 sm:px-8">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm text-[#77766d]">
                    Общая стоимость
                  </span>

                  <span className="text-2xl font-semibold tracking-tight tabular-nums text-[#292923]">
                    {totalPrice.toLocaleString("ru-RU")} ₽
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                    setIsOrderSuccess(false);
                  }}
                  className="w-full rounded-lg bg-[#626954] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#4e5542] active:scale-[0.99]"
                >
                  Оформить заказ
                </button>

                <p className="mt-3 text-center text-xs text-[#99958b]">
                  Спасибо, что выбираете CatalogPro
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Оформление заказа */}
      {isCheckoutOpen && (
        <div
          onClick={() => {
            setIsCheckoutOpen(false);
            setIsOrderSuccess(false);
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#292923]/50 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="my-auto w-full max-w-lg rounded-xl border border-[#e3dfd5] bg-[#fffefa] p-6 shadow-2xl sm:p-8"
          >
            {isOrderSuccess ? (
              /* Успешное оформление */
              <div className="py-8 text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#eae6dc] text-3xl text-[#626954]">
                  ✓
                </div>

                <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#777b66]">
                  CatalogPro
                </p>

                <h3 className="text-2xl font-medium text-[#292923]">
                  Заказ оформлен!
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#77766d]">
                  Спасибо за ваш выбор. Это демонстрационное подтверждение:
                  заказ пока не отправлен в настоящую систему.
                </p>

                <p className="mt-6 text-sm text-[#77766d]">Сумма заказа</p>

                <p className="mt-1 text-2xl font-semibold text-[#292923]">
                  {completedOrderTotal.toLocaleString("ru-RU")} ₽
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setIsOrderSuccess(false);
                  }}
                  className="mt-8 w-full rounded-lg bg-[#626954] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#4e5542]"
                >
                  Вернуться в магазин
                </button>
              </div>
            ) : (
              <>
                <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#777b66]">
                  Your order
                </p>

                <h3 className="text-2xl font-medium tracking-tight text-[#292923]">
                  Оформление заказа
                </h3>

                <p className="mt-2 text-sm text-[#77766d]">
                  Заполните контактные данные для оформления заказа.
                </p>

                {/* Состав заказа */}
                <div className="mt-6 space-y-3 rounded-lg bg-[#f4f1ea] p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#777b66]">
                    Ваш заказ
                  </p>

                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex justify-between gap-4 text-sm"
                    >
                      <span className="text-[#62625a]">
                        {item.product.name} × {item.quantity}
                      </span>

                      <span className="shrink-0 font-medium text-[#292923]">
                        {(item.product.price * item.quantity).toLocaleString(
                          "ru-RU",
                        )}{" "}
                        ₽
                      </span>
                    </div>
                  ))}

                  <div className="flex justify-between border-t border-[#e3dfd5] pt-3">
                    <span className="text-sm font-medium text-[#292923]">
                      Итого
                    </span>

                    <span className="text-lg font-semibold text-[#292923]">
                      {totalPrice.toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                </div>

                {/* Контактная форма */}
                <form
                  onSubmit={handleCheckoutSubmit}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#292923]">
                      Ваше имя
                    </label>

                    <input
                      type="text"
                      name="name"
                      placeholder="Введите имя"
                      required
                      className="w-full rounded-lg border border-[#e3dfd5] bg-white px-4 py-3 text-sm text-[#292923] outline-none transition-colors placeholder:text-[#aaa69c] focus:border-[#626954]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#292923]">
                      Телефон
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="+7 (___) ___-__-__"
                      required
                      className="w-full rounded-lg border border-[#e3dfd5] bg-white px-4 py-3 text-sm text-[#292923] outline-none transition-colors placeholder:text-[#aaa69c] focus:border-[#626954]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#292923]">
                      Адрес доставки
                    </label>

                    <textarea
                      name="address"
                      placeholder="Город, улица, дом, квартира"
                      required
                      rows={3}
                      className="w-full resize-none rounded-lg border border-[#e3dfd5] bg-white px-4 py-3 text-sm text-[#292923] outline-none transition-colors placeholder:text-[#aaa69c] focus:border-[#626954]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#626954] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#4e5542]"
                  >
                    Подтвердить заказ
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsCheckoutOpen(false);
                      setIsCartOpen(true);
                    }}
                    className="w-full py-2 text-sm text-[#77766d] transition-colors hover:text-[#292923]"
                  >
                    Вернуться в корзину
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={(userName) => setUser(userName)}
      />
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={productList}
        onAddProduct={handleAddProduct}
        onDeleteProduct={handleDeleteProduct}
      />
    </main>
  );
}
