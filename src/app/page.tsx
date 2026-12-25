"use client";

import { useState } from "react";
import Link from "next/link";
import { KeywordSignupModal } from "@/components/KeywordSignupModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="flex min-h-dvh flex-col justify-end lg:items-center lg:justify-center bg-[#fff2e3] px-6 pb-4 lg:pb-0 text-neutral-100">
      <div className="w-full max-w-xl space-y-4 lg:flex lg:flex-col lg:items-center lg:text-center">
        <div className="flex lg:justify-center">
          <p className="text-xs  tracking-[0.10em] font-serif text-transparent bg-clip-text bg-gradient-to-r from-neutral-500 via-neutral-500 to-neutral-500">
            Hola Matrizapp
          </p>
        </div>
        <h1 className="text-4xl text-neutral-700 font-light tracking-tighter sm:text-5xl">
          Matriz de Eisenhower.
        </h1>
        <p className="mx-auto max-w-md text-sm font-serif font-light text-neutral-500">
          Separa lo urgente de lo importante por espacio de trabajo.
        </p>

        <div className="flex flex-col-reverse items-center justify-center gap-3 pt-2 lg:flex-row lg:w-auto lg:pt-4">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="rounded-full bg-neutral-800 w-full lg:w-auto px-5 py-3 text-sm font-medium text-neutral-100 transition hover:bg-neutral-700 whitespace-nowrap"
          >
            Crear cuenta
          </button>
          <Link
            href="/login"
            className="rounded-full border border-neutral-800/20 w-full lg:w-auto px-5 py-3 text-sm font-medium text-neutral-800 text-center transition hover:bg-neutral-800/5 whitespace-nowrap"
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