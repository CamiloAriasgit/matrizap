"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, LogOut, MoreVertical, Plus, Trash2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Quadrant = "do" | "schedule" | "delegate" | "eliminate";

type TenantMembership = {
  tenant_id: string;
  keyword: string;
  role: string;
  tenants: { id: string; name: string } | null;
};

type Task = {
  id: string;
  tenant_id: string;
  title: string;
  quadrant: Quadrant;
  completed: boolean;
};

const QUADRANTS: { id: Quadrant; title: string; subtitle: string }[] = [
  { id: "do", title: "Hacer ya", subtitle: "Urgente e importante" },
  { id: "schedule", title: "Planificar", subtitle: "Importante, no urgente" },
  { id: "delegate", title: "Delegar", subtitle: "Urgente, no importante" },
  { id: "eliminate", title: "Eliminar", subtitle: "Ni urgente ni importante" },
];

export function EisenhowerMatrix({
  memberships,
  initialTasks,
  userEmail,
}: {
  memberships: TenantMembership[];
  initialTasks: Task[];
  userEmail: string;
}) {
  const router = useRouter();
  const supabase = createClient();

  const [activeTenantId, setActiveTenantId] = useState(
    memberships[0]?.tenant_id ?? ""
  );
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drafts, setDrafts] = useState<Record<Quadrant, string>>({
    do: "",
    schedule: "",
    delegate: "",
    eliminate: "",
  });

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const currentMembership = memberships.find(
    (m) => m.tenant_id === activeTenantId
  );
  const visibleTasks = tasks.filter((t) => t.tenant_id === activeTenantId);

  async function addTask(quadrant: Quadrant) {
    const title = drafts[quadrant].trim();
    if (!title || !activeTenantId) return;

    const { data, error } = await supabase
      .from("tasks")
      .insert({ tenant_id: activeTenantId, title, quadrant })
      .select("id, tenant_id, title, quadrant, completed")
      .single();

    if (!error && data) {
      setTasks((prev) => [data as Task, ...prev]);
      setDrafts((prev) => ({ ...prev, [quadrant]: "" }));
    }
  }

  async function toggleTask(task: Task) {
    const nextCompleted = !task.completed;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id ? { ...t, completed: nextCompleted } : t
      )
    );
    await supabase
      .from("tasks")
      .update({ completed: nextCompleted })
      .eq("id", task.id);
  }

  async function moveTask(taskId: string, quadrant: Quadrant) {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, quadrant } : t))
    );
    await supabase.from("tasks").update({ quadrant }).eq("id", taskId);
  }

  async function deleteTask(taskId: string) {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    await supabase.from("tasks").delete().eq("id", taskId);
  }

  async function handleSignOut() {
    setMenuOpen(false);
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-dvh bg-[#fff2e3] text-neutral-800">
      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-6 py-6 md:py-10">
        <header className="flex flex-col gap-3 border-b border-neutral-800/15 pb-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <p className="truncate font-serif text-xs tracking-[0.10em] text-neutral-500">
              {userEmail}
              <span className="hidden text-neutral-700">
                {currentMembership?.keyword || "—"}
              </span>
            </p>

            <div className="flex items-center justify-between gap-3">
              <h1 className="text-3xl font-light tracking-tighter text-neutral-700 sm:text-4xl">
                Matriz de Eisenhower.
              </h1>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="rounded-full p-2 text-neutral-700 transition hover:bg-neutral-800/10 md:hidden"
                aria-label="Abrir opciones de espacio y sesión"
                aria-expanded={menuOpen}
              >
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <select
              value={activeTenantId}
              onChange={(e) => setActiveTenantId(e.target.value)}
              className="border-b border-neutral-800/25 bg-transparent px-2 py-1.5 text-sm text-neutral-800 outline-none transition focus:border-neutral-800"
            >
              {memberships.map((m) => (
                <option
                  key={m.tenant_id}
                  value={m.tenant_id}
                  className="bg-[#fff2e3]"
                >
                  {m.tenants?.name ?? m.tenant_id}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleSignOut}
              className="flex items-center gap-1.5 rounded-full border border-neutral-800/20 px-4 py-1.5 text-sm font-medium text-neutral-800 transition hover:bg-neutral-800/5"
            >
              <LogOut className="h-4 w-4" />
              Salir
            </button>
          </div>
        </header>

        {/* Hoja / menú móvil anclado abajo */}
        {menuOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-neutral-950/40 backdrop-blur-[2px] md:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <div
              className="w-full space-y-5 rounded-t-3xl bg-[#fff2e3] px-6 pt-5 pb-7 text-neutral-800 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-neutral-800/15 pb-3">
                <div>
                  <p className="font-serif text-xs tracking-[0.10em] text-neutral-500">
                    Opciones
                  </p>
                  <h2 className="text-lg font-light text-neutral-800">
                    Espacio y sesión
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full p-1.5 text-neutral-600 transition hover:bg-neutral-800/10 hover:text-neutral-900"
                  aria-label="Cerrar menú"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="mobile-tenant-select"
                  className="block font-serif text-xs text-neutral-500"
                >
                  Espacio activo
                </label>
                <select
                  id="mobile-tenant-select"
                  value={activeTenantId}
                  onChange={(e) => {
                    setActiveTenantId(e.target.value);
                    setMenuOpen(false);
                  }}
                  className="w-full border-b border-neutral-800/25 bg-transparent py-2.5 text-sm text-neutral-800 outline-none focus:border-neutral-800"
                >
                  {memberships.map((m) => (
                    <option
                      key={m.tenant_id}
                      value={m.tenant_id}
                      className="bg-[#fff2e3]"
                    >
                      {m.tenants?.name ?? m.tenant_id}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-neutral-800 px-5 py-3 text-sm font-medium text-neutral-100 transition hover:bg-neutral-700"
              >
                <LogOut className="h-4 w-4" />
                Salir
              </button>
            </div>
          </div>
        )}

        <div className="mt-auto grid gap-8 pt-6 md:mt-0 md:grid-cols-2 md:gap-x-10 md:gap-y-8">
          {QUADRANTS.map((q) => {
            const qTasks = visibleTasks.filter((t) => t.quadrant === q.id);

            return (
              <section
                key={q.id}
                className="flex flex-col border-b border-neutral-800/15 pb-6 md:border-b-0 md:border-t md:border-neutral-800/15 md:pt-5 md:pb-2"
              >
                <div className="mb-3 flex items-baseline justify-between">
                  <div>
                    <h2 className="text-lg font-normal tracking-tight text-neutral-800">
                      {q.title}
                    </h2>
                    <p className="font-serif text-xs text-neutral-500">
                      {q.subtitle}
                    </p>
                  </div>
                  <span className="text-xs text-neutral-500">
                    {qTasks.length}
                  </span>
                </div>

                <div className="flex items-end gap-2 border-b border-neutral-800/20 pb-1.5 focus-within:border-neutral-800">
                  <input
                    value={drafts[q.id]}
                    onChange={(e) =>
                      setDrafts((prev) => ({
                        ...prev,
                        [q.id]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => e.key === "Enter" && addTask(q.id)}
                    placeholder="Nueva tarea..."
                    className="flex-1 bg-transparent py-1.5 text-sm text-neutral-800 placeholder:text-neutral-400 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => addTask(q.id)}
                    className="rounded-full bg-neutral-800 p-2 text-neutral-100 transition hover:bg-neutral-700"
                    aria-label={`Agregar a ${q.title}`}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <ul className="mt-3 divide-y divide-neutral-800/10">
                  {qTasks.map((task) => (
                    <li
                      key={task.id}
                      className="flex items-center justify-between gap-2 py-2.5 text-sm"
                    >
                      <button
                        type="button"
                        onClick={() => toggleTask(task)}
                        className="flex flex-1 items-center gap-2.5 text-left"
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                            task.completed
                              ? "border-neutral-800 bg-neutral-800 text-neutral-100"
                              : "border-neutral-800/35"
                          }`}
                        >
                          {task.completed && <Check className="h-3 w-3" />}
                        </span>
                        <span
                          className={
                            task.completed
                              ? "text-neutral-400 line-through"
                              : "text-neutral-800"
                          }
                        >
                          {task.title}
                        </span>
                      </button>

                      <select
                        value={task.quadrant}
                        onChange={(e) =>
                          moveTask(task.id, e.target.value as Quadrant)
                        }
                        className="bg-transparent px-1.5 py-1 text-xs text-neutral-600 outline-none transition focus:text-neutral-900"
                      >
                        {QUADRANTS.map((opt) => (
                          <option
                            key={opt.id}
                            value={opt.id}
                            className="bg-[#fff2e3]"
                          >
                            {opt.title}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        className="rounded-full p-1 text-neutral-400 transition hover:bg-neutral-800/5 hover:text-red-600"
                        aria-label="Eliminar tarea"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}