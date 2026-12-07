"use client";

import { useState, type FormEvent } from "react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userName: string) => void;
}

export default function AuthModal({
  isOpen,
  onClose,
  onSuccess,
}: AuthModalProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Заполните email и пароль");
      return;
    }

    if (isRegister && !name.trim()) {
      setError("Введите ваше имя для регистрации");
      return;
    }

    if (password.length < 6) {
      setError("Пароль должен содержать минимум 6 символов");
      return;
    }

    const finalName = isRegister ? name.trim() : email.split("@")[0];

    onSuccess(finalName);

    setName("");
    setEmail("");
    setPassword("");
    onClose();
  };

  const handleModeChange = () => {
    setIsRegister((prev) => !prev);
    setError("");
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292923]/40 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-xl border border-[#e3dfd5] bg-[#fffefa] p-6 shadow-2xl sm:p-8"
      >
        {/* Кнопка закрытия */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full border border-[#e3dfd5] text-2xl leading-none text-[#77766d] transition-colors hover:bg-[#eae6dc] hover:text-[#292923]"
        >
          ×
        </button>

        {/* Заголовок */}
        <div className="pr-10">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#777b66]">
            CatalogPro Account
          </p>

          <h3 className="text-2xl font-medium tracking-tight text-[#292923]">
            {isRegister ? "Создать аккаунт" : "С возвращением"}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#77766d]">
            {isRegister
              ? "Создайте профиль, чтобы пользоваться возможностями магазина."
              : "Войдите в свой аккаунт, чтобы продолжить."}
          </p>
        </div>

        {/* Форма */}
        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          {isRegister && (
            <div>
              <label className="mb-2 block text-sm font-medium text-[#292923]">
                Ваше имя
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Введите имя"
                required
                className="w-full rounded-lg border border-[#e3dfd5] bg-[#fffefa] px-4 py-3 text-sm text-[#292923] outline-none transition-all placeholder:text-[#aaa69c] focus:border-[#626954] focus:ring-2 focus:ring-[#626954]/10"
              />
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-[#292923]">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full rounded-lg border border-[#e3dfd5] bg-[#fffefa] px-4 py-3 text-sm text-[#292923] outline-none transition-all placeholder:text-[#aaa69c] focus:border-[#626954] focus:ring-2 focus:ring-[#626954]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#292923]">
              Пароль
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Минимум 6 символов"
              minLength={6}
              required
              className="w-full rounded-lg border border-[#e3dfd5] bg-[#fffefa] px-4 py-3 text-sm text-[#292923] outline-none transition-all placeholder:text-[#aaa69c] focus:border-[#626954] focus:ring-2 focus:ring-[#626954]/10"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#626954] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#4e5542] active:scale-[0.99]"
          >
            {isRegister ? "Зарегистрироваться" : "Войти"}
          </button>
        </form>

        {/* Переключение между входом и регистрацией */}
        <div className="mt-6 border-t border-[#e3dfd5] pt-5 text-center text-sm text-[#77766d]">
          {isRegister ? "Уже есть аккаунт?" : "Ещё нет аккаунта?"}

          <button
            type="button"
            onClick={handleModeChange}
            className="ml-1 font-medium text-[#626954] transition-colors hover:text-[#4e5542] hover:underline"
          >
            {isRegister ? "Войти" : "Зарегистрироваться"}
          </button>
        </div>
      </div>
    </div>
  );
}
