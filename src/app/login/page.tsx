"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (loginError) {
      setError(loginError.message);
      setLoading(false);
      return;
    }

    router.push("/app");
    router.refresh();
  }

  return (
    <main className="flex min-h-dvh flex-col justify-end bg-[#fff2e3] px-6 pb-4 text-neutral-800 lg:items-center lg:justify-center lg:pb-0">
      <div className="w-full max-w-md space-y-6 lg:text-left">
        <div className="space-y-1.5">
          <p className="text-xs tracking-[0.10em] font-serif text-neutral-500">
            Hola Matrizapp
          </p>
          <h1 className="text-4xl font-light tracking-tighter text-neutral-700 sm:text-5xl">
            Iniciar sesión.
          </h1>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-serif text-neutral-500"
            >
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b border-neutral-800/20 bg-transparent py-2.5 text-sm text-neutral-800 outline-none transition focus:border-neutral-800"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-serif text-neutral-500"
            >
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-neutral-800/20 bg-transparent py-2.5 text-sm text-neutral-800 outline-none transition focus:border-neutral-800"
            />
          </div>

          {error && <p className="text-xs text-red-600">{error}</p>}

          <div className="flex flex-col gap-3 pt-1 lg:flex-row lg:items-center lg:justify-between">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-neutral-800 px-5 py-3 text-sm font-medium text-neutral-100 transition hover:bg-neutral-700 disabled:opacity-50 lg:w-auto lg:whitespace-nowrap"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>

            <p className="text-center text-xs text-neutral-500 lg:text-right">
              ¿Nuevo aquí?{" "}
              <Link
                href="/"
                className="border-b border-neutral-800/40 font-medium text-neutral-800 transition hover:border-neutral-800"
              >
                Crear cuenta
              </Link>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}