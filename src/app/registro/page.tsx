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
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-4 text-neutral-100">
      <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6">
        <p className="text-xs uppercase tracking-widest text-neutral-400">
          Paso 2 de 2
        </p>
        <h1 className="mt-1 text-2xl font-semibold">Credenciales de acceso</h1>

        <form onSubmit={handleRegister} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs text-neutral-400">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-neutral-400">
              Nombre del espacio (tenant)
            </label>
            <input
              type="text"
              value={tenantName}
              onChange={(e) => setTenantName(e.target.value)}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-neutral-400">
              Contraseña de la app
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-500"
            />
          </div>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200 disabled:opacity-50"
          >
            {loading ? "Creando espacio..." : "Finalizar registro"}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-neutral-400">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="text-white underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  );
}