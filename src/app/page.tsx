"use client";

import { useState } from "react";
import Link from "next/link";
import { KeywordSignupModal } from "@/components/KeywordSignupModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="flex min-h-screen flex-col justify-end lg:items-center lg:justify-center bg-[#fff2e3] px-6 pb-4 lg:pb-0 text-neutral-100">
      <div className="w-full max-w-xl space-y-4 lg:text-center">
        <div className="flex">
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

        <div className="flex flex-col flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="rounded-full bg-neutral-800 w-full px-5 py-3 text-sm font-medium text-neutral-100 transition hover:bg-neutral-700"
          >
            Crear cuenta
          </button>
          <div className="">
            <span className="text-neutral-800/60 text-sm">¿Ya tienes cuenta?  </span>
          <Link
            href="/login"
            className="w-full border-b text-sm text-center font-medium text-neutral-700 transition hover:bg-text-800"
          >
            Iniciar sesión
          </Link>
          </div>
        </div>
      </div>

      <KeywordSignupModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </main>
  );
}