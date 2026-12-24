"use client";

import { useState } from "react";
import Link from "next/link";
import { KeywordSignupModal } from "@/components/KeywordSignupModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="flex min-h-screen flex-col justify-end lg:items-center lg:justify-center bg-neutral-950 px-6 pb-4 lg:pb-0 text-neutral-100">
      <div className="w-full max-w-xl space-y-6 lg:text-center">
        <div className="flex">
          <p className="text-xs uppercase tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-pink-400 to-blue-400">
            HI matrizapp
          </p>
        </div>
        <h1 className="text-4xl tracking-tighter sm:text-5xl">
          Matriz de Eisenhower sin ruido.
        </h1>
        <p className="mx-auto max-w-md text-sm text-neutral-400">
          Separa lo urgente de lo importante por espacio de trabajo, con tu
          palabra clave vinculada desde el primer paso.
        </p>

        <div className="flex flex-col flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="rounded-full bg-white w-full px-5 py-3 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
          >
            Crear cuenta
          </button>
          <Link
            href="/login"
            className="rounded-full bg-neutral-900 w-full px-5 py-3 text-sm text-center font-medium text-neutral-200 transition hover:bg-neutral-800"
          >
            Iniciar sesión
          </Link>
        </div>
      </div>

      <KeywordSignupModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </main>
  );
}