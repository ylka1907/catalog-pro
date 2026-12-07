"use client";

import { useState } from "react";
import type { Product } from "@/data/products";

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddProduct: (newProduct: Omit<Product, "id">) => void;
  onDeleteProduct: (id: number) => void;
}

export default function AdminModal({
  isOpen,
  onClose,
  products,
  onAddProduct,
  onDeleteProduct,
}: AdminModalProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const productPrice = Number(price);

    if (
      !name.trim() ||
      !category.trim() ||
      price.trim() === "" ||
      !Number.isFinite(productPrice) ||
      productPrice < 0
    ) {
      return;
    }

    onAddProduct({
      name: name.trim(),
      category: category.trim(),
      price: productPrice,
      description: description.trim() || "Новый товар из каталога",
      image: image.trim() || "https://unsplash.com",
    });

    setName("");
    setCategory("");
    setPrice("");
    setDescription("");
    setImage("");
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 backdrop-blur-sm p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full max-w-2xl max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:p-8"
      >
        <div className="mb-6 flex items-center justify-between gap-3 border-b border-stone-200 pb-5 sm:mb-8 ">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-[0.2em] text-stone-500">
              CatalogPro / Dashboard
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">
              Управление каталогом
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full text-2xl text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700">
              Название товара
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, Дизайнерское кресло"
              className="w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-900 outline-none transition-all placeholder:text-stone-400 focus:border-stone-500 focus:bg-white focus:ring-2 focus:ring-stone-200"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700">
              Категория
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Например, Кресла"
              className="w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-900 outline-none transition-all placeholder:text-stone-400 focus:border-stone-500 focus:bg-white focus:ring-2 focus:ring-stone-200"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700">
              Цена
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={price}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) {
                  setPrice(value);
                }
              }}
              placeholder="Например, 25 000"
              className="w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-900 outline-none transition-all placeholder:text-stone-400 focus:border-stone-500 focus:bg-white focus:ring-2 focus:ring-stone-200"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700">
              Описание
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Описание товара..."
              rows={3}
              className="w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-900 outline-none transition-all placeholder:text-stone-400 focus:border-stone-500 focus:bg-white focus:ring-2 focus:ring-stone-200"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-stone-700">
              Ссылка на изображение
            </label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-900 outline-none transition-all placeholder:text-stone-400 focus:border-stone-500 focus:bg-white focus:ring-2 focus:ring-stone-200"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-stone-900 py-3.5 font-medium text-white hover:bg-stone-700 transition-colors active:scale-[0.99]"
          >
            Добавить товар
          </button>
        </form>

        <div className="mt-10 border-t border-stone-200 pt-8">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-semibold tracking-tight text-stone-900">
              Существующие товары
            </h3>

            <span className="text-sm text-stone-500">
              {products.length} товаров
            </span>
          </div>
          {products.length === 0 ? (
            <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 px-4 py-10 text-center">
              <p className="text-sm text-stone-500">
                В каталоге пока нет товаров
              </p>
            </div>
          ) : (
            <div className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-3 p-4 transition-colors hover:bg-stone-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <h4 className="break-words font-medium text-stone-900">
                      {product.name}
                    </h4>
                    <p className="mt-1 text-sm text-stone-500">
                      {product.category}
                    </p>
                    <p className="mt-2 text-sm font-semibold tabular-nums text-stone-900">
                      {product.price.toLocaleString("ru-RU")}₽
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteProduct(product.id)}
                    aria-label={`Удалить ${product.name}`}
                    className="inline-flex shrink-0 items-center justify-center self-start rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-700 transition-colors hover:border-red-300 hover:bg-red-50 active:scale-[0.98] sm:self-center"
                  >
                    Удалить
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
