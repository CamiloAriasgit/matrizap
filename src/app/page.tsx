"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { KeywordSignupModal } from "@/components/KeywordSignupModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="flex min-h-dvh flex-col justify-between bg-[#fff2e3] px-6 pb-4 pt-6 text-neutral-100 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:py-10">
      <style jsx>{`
        @keyframes slowOrbit {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes slowCounterOrbit {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        @keyframes slowDrift {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-7px);
          }
        }
        @keyframes softPulse {
          0%,
          100% {
            opacity: 0.45;
          }
          50% {
            opacity: 0.92;
          }
        }
        .spin-cw {
          transform-box: fill-box;
          transform-origin: center;
          animation: slowOrbit 28s linear infinite;
        }
        .spin-ccw {
          transform-box: fill-box;
          transform-origin: center;
          animation: slowCounterOrbit 36s linear infinite;
        }
        .drift-a {
          transform-box: fill-box;
          transform-origin: center;
          animation: slowDrift 15s ease-in-out infinite;
        }
        .drift-b {
          transform-box: fill-box;
          transform-origin: center;
          animation: slowDrift 21s ease-in-out infinite reverse;
        }
        .pulse-soft {
          animation: softPulse 11s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .spin-cw,
          .spin-ccw,
          .drift-a,
          .drift-b,
          .pulse-soft {
            animation: none;
          }
        }
      `}</style>

      {/* Friso de 4 columnas #d48a54: arriba en móvil, derecha en desktop */}
      <div
        aria-hidden="true"
        className="grid w-full flex-1 grid-cols-4 gap-2 pb-6 lg:order-2 lg:col-span-6 lg:h-[82dvh] lg:max-h-[760px] lg:flex-none lg:gap-3 lg:pb-0"
      >
        {/* Columna 1: Ciencia */}
        <div className="h-full bg-[#d48a54] px-1.5 py-3 text-neutral-950/75">
          <svg
            viewBox="0 0 80 340"
            className="h-full w-full"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <g className="spin-cw">
              <ellipse cx="40" cy="56" rx="24" ry="8" stroke="currentColor" strokeWidth="1" />
              <ellipse
                cx="40"
                cy="56"
                rx="24"
                ry="8"
                transform="rotate(60 40 56)"
                stroke="currentColor"
                strokeWidth="1"
              />
              <ellipse
                cx="40"
                cy="56"
                rx="24"
                ry="8"
                transform="rotate(-60 40 56)"
                stroke="currentColor"
                strokeWidth="1"
              />
            </g>
            <circle cx="40" cy="56" r="2.2" fill="currentColor" className="pulse-soft" />

            <g className="drift-a">
              <line x1="24" y1="138" x2="56" y2="174" stroke="currentColor" strokeWidth="1" />
              <line x1="56" y1="138" x2="24" y2="174" stroke="currentColor" strokeWidth="1" />
              <circle cx="24" cy="138" r="3" stroke="currentColor" strokeWidth="1" />
              <circle cx="56" cy="138" r="3" stroke="currentColor" strokeWidth="1" />
              <circle cx="24" cy="174" r="3" stroke="currentColor" strokeWidth="1" />
              <circle cx="56" cy="174" r="3" stroke="currentColor" strokeWidth="1" />
            </g>

            <g className="spin-ccw">
              <circle cx="40" cy="268" r="22" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 4" />
              <circle cx="40" cy="268" r="11" stroke="currentColor" strokeWidth="1" />
            </g>
          </svg>
        </div>

        {/* Columna 2: Historia */}
        <div className="h-full bg-[#d48a54] px-1.5 py-3 text-neutral-950/75">
          <svg
            viewBox="0 0 80 340"
            className="h-full w-full"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <line
              x1="40"
              y1="14"
              x2="40"
              y2="326"
              stroke="currentColor"
              strokeWidth="0.85"
              strokeDasharray="2 5"
              className="pulse-soft"
            />
            <g className="spin-ccw">
              <circle cx="40" cy="68" r="22" stroke="currentColor" strokeWidth="1" />
              <path d="M18 68 H62" stroke="currentColor" strokeWidth="0.9" />
              <ellipse cx="40" cy="68" rx="10" ry="22" stroke="currentColor" strokeWidth="0.9" />
            </g>
            <g className="drift-b">
              <path d="M18 188 C30 170, 50 170, 62 188" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              <path d="M24 202 C34 190, 46 190, 56 202" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            </g>
            <circle cx="40" cy="284" r="7" stroke="currentColor" strokeWidth="1" className="drift-a" />
          </svg>
        </div>

        {/* Columna 3: Matemática */}
        <div className="h-full bg-[#d48a54] px-1.5 py-3 text-neutral-950/75">
          <svg
            viewBox="0 0 80 340"
            className="h-full w-full"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <g className="drift-a">
              <path
                d="M16 96 A 32 32 0 0 1 64 64 A 20 20 0 0 1 44 44 A 11 11 0 0 1 55 55"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </g>
            <g className="drift-b">
              <path
                d="M10 178 Q 25 156, 40 178 T 70 178"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </g>
            <g className="spin-cw">
              <polygon
                points="40,242 64,284 16,284"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle cx="40" cy="270" r="14" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 3" />
            </g>
          </svg>
        </div>

        {/* Columna 4: Astronomía */}
        <div className="h-full bg-[#d48a54] px-1.5 py-3 text-neutral-950/75">
          <svg
            viewBox="0 0 80 340"
            className="h-full w-full"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <g className="drift-b">
              <circle cx="40" cy="60" r="17" stroke="currentColor" strokeWidth="1" />
              <path
                d="M44 43 A 17 17 0 0 0 44 77 A 12 17 0 0 1 44 43 Z"
                fill="currentColor"
                opacity="0.7"
              />
            </g>
            <g className="pulse-soft">
              <polyline
                points="18,154 38,136 58,166 66,144"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="18" cy="154" r="2" fill="currentColor" />
              <circle cx="38" cy="136" r="2" fill="currentColor" />
              <circle cx="58" cy="166" r="2" fill="currentColor" />
              <circle cx="66" cy="144" r="1.6" fill="currentColor" />
            </g>
            <g className="spin-ccw">
              <circle cx="40" cy="270" r="24" stroke="currentColor" strokeWidth="0.9" strokeDasharray="1 5" />
              <circle cx="40" cy="270" r="12" stroke="currentColor" strokeWidth="1" />
            </g>
          </svg>
        </div>
      </div>

      {/* Bloque de texto y botones: abajo en móvil, izquierda en desktop */}
      <div className="w-full max-w-xl space-y-4 lg:order-1 lg:col-span-6 lg:flex lg:flex-col lg:items-start lg:text-left">
        <div className="flex lg:justify-start">
          <p className="text-xs tracking-[0.10em] font-serif text-transparent bg-clip-text bg-gradient-to-r from-neutral-500 via-neutral-500 to-neutral-500">
            Hola Matrizap
          </p>
        </div>
        <h1 className="text-4xl text-neutral-700 font-light tracking-tighter sm:text-5xl">
          Matriz de Eisenhower.
        </h1>
        <p className="max-w-md text-sm font-serif font-light text-neutral-500 lg:mx-0">
          Separa lo urgente de lo importante por espacio de trabajo.
        </p>

        <div className="flex w-full flex-col-reverse items-center justify-center gap-3 pt-2 lg:w-auto lg:flex-row lg:justify-start lg:pt-4">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="grid w-full grid-cols-[1.25rem_1fr_1.25rem] items-center gap-2 whitespace-nowrap rounded-full bg-neutral-800 px-5 py-3 pl-3 text-sm font-medium text-neutral-100 transition hover:bg-neutral-700 lg:w-auto"
          >
            <Image
              src="/images/app-logo.png"
              alt="Logo de Matrizap"
              width={20}
              height={20}
              priority
              className="h-5 w-5 hidden shrink-0 rounded-sm object-contain"
            />
            <span className="col-start-2 text-center">Crear cuenta con Google</span>
          </button>
          <Link
            href="/login"
            className="w-full whitespace-nowrap rounded-full border border-neutral-800/20 px-5 py-3 text-center text-sm font-medium text-neutral-800 transition hover:bg-neutral-800/5 lg:w-auto"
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