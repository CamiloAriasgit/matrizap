"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function RegistroPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [tenantName, setTenantName] = useState("Mi espacio");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedEmail = sessionStorage.getItem("matriz_signup_email") ?? "";
    setEmail(savedEmail);
  }, []);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    if (!data.session) {
      setError(
        "Cuenta creada, pero no hay sesión activa. Desactiva 'Confirm email' en Supabase Auth para completar el onboarding directo."
      );
      setLoading(false);
      return;
    }

    const { error: rpcError } = await supabase.rpc(
      "bootstrap_tenant_membership",
      {
        p_tenant_name: tenantName.trim() || "Mi espacio",
      }
    );

    if (rpcError) {
      setError(rpcError.message);
      setLoading(false);
      return;
    }

    sessionStorage.removeItem("matriz_signup_email");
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
            Credenciales de acceso.
          </h1>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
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
              htmlFor="tenantName"
              className="block text-xs font-serif text-neutral-500"
            >
              Nombre del espacio (tenant)
            </label>
            <input
              id="tenantName"
              type="text"
              value={tenantName}
              onChange={(e) => setTenantName(e.target.value)}
              className="w-full border-b border-neutral-800/20 bg-transparent py-2.5 text-sm text-neutral-800 outline-none transition focus:border-neutral-800"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-serif text-neutral-500"
            >
              Contraseña de la app
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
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
              {loading ? "Creando espacio..." : "Finalizar registro"}
            </button>

            <p className="text-center text-xs text-neutral-500 lg:text-right">
              ¿Ya tienes cuenta?{" "}
              <Link
                href="/login"
                className="border-b border-neutral-800/40 font-medium text-neutral-800 transition hover:border-neutral-800"
              >
                Inicia sesión
              </Link>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}