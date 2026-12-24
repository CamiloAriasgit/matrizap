"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function KeywordSignupModal({ open, onClose }: Props) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  function handleClose() {
    setStep(1);
    setError("");
    onClose();
  }

  function handleEmailNext(e: React.FormEvent) {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    setEmail(cleanEmail);
    setError("");
    setStep(2);
  }

  async function handleKeywordSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanKeyword = keyword.trim();

    if (!cleanKeyword) {
      setError("Completa tu palabra clave.");
      return;
    }

    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error: insertError } = await supabase
      .from("keyword_recoveries")
      .insert({ email: cleanEmail, keyword: cleanKeyword });

    setLoading(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    sessionStorage.setItem("matriz_signup_email", cleanEmail);
    handleClose();
    router.push("/registro");
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0e0e0e] text-neutral-100">
      {/* Barra superior minimalista */}
      <div className="flex items-center justify-between px-6 py-5">
        <div className="w-9">
          {step === 2 && (
            <button
              type="button"
              onClick={() => {
                setError("");
                setStep(1);
              }}
              className="rounded-lg p-2 text-neutral-400 transition hover:bg-neutral-900 hover:text-white"
              aria-label="Volver"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
        </div>

        <p className="text-xs uppercase tracking-widest text-neutral-500">
          Paso {step} de 3
        </p>

        <button
          type="button"
          onClick={handleClose}
          className="rounded-lg p-2 text-neutral-400 transition hover:bg-neutral-900 hover:text-white"
          aria-label="Cerrar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Contenido centrado a pantalla completa */}
      <div className="flex flex-1 items-center justify-center px-6 pb-16">
        <div className="w-full max-w-md">
          {step === 1 ? (
            <>
              <div className="mb-8">
                <h2 className="text-4xl font-light tracking-tight">
                  Crear cuenta
                </h2>
                <p className="mt-1.5 text-sm text-neutral-400">
                  Ingresa tu correo para empezar.
                </p>
              </div>

              <form onSubmit={handleEmailNext} className="space-y-5">
                <div>
                  <label className="mb-1.5 block text-xs text-neutral-400">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    required
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className="w-full rounded-sm border border-neutral-400 bg-transparent px-3.5 py-4 text-sm outline-none focus:border-blue-300"
                  />
                </div>

                {error && <p className="text-xs text-red-400">{error}</p>}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#a9c8fc] px-4 py-3 text-sm font-medium text-[#163771] transition hover:bg-neutral-200"
                >
                  Siguiente
                </button>
              </form>
            </>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-4xl font-light tracking-tight">
                  ¡Bienvenido, <span className="text-[#a9c8fc]">{email}</span>!
                </h2>
                <p className="mt-1.5 text-sm text-neutral-400">
                  Elige una palabra clave para tu cuenta.
                </p>
              </div>

              <form onSubmit={handleKeywordSubmit} className="space-y-5">
                <div>
                  <label className="mb-1.5 block text-xs text-neutral-400">
                    Palabra clave
                  </label>
                  <input
                    type="text"
                    required
                    autoFocus
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Ej. horizonte, brújula, foco"
                    className="w-full rounded-sm border border-neutral-400 bg-transparent px-3.5 py-4 text-sm outline-none focus:border-blue-300"
                  />
                </div>

                {error && <p className="text-xs text-red-400">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-[#a9c8fc] px-4 py-3 text-sm font-medium text-[#163771] transition hover:bg-neutral-200 disabled:opacity-50"
                >
                  {loading ? "Guardando..." : "Continuar a contraseña"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}