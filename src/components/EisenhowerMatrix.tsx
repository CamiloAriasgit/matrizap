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
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 text-neutral-100">
      <header className="flex flex-col gap-4 pb-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="truncate text-xs text-neutral-400">
            {userEmail}
            <span className="hidden text-neutral-200">
              {currentMembership?.keyword || "—"}
            </span>
          </p>

          <div className="flex items-center justify-between gap-3">
            <h1 className="text-2xl font-medium sm:text-3xl">
              Matriz de Eisenhower
            </h1>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="rounded-lg text-neutral-200 transition hover:bg-neutral-800 md:hidden"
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
            className="rounded-lg bg-neutral-900 px-3 py-2 text-sm outline-none"
          >
            {memberships.map((m) => (
              <option key={m.tenant_id} value={m.tenant_id}>
                {m.tenants?.name ?? m.tenant_id}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center gap-1.5 rounded-lg border border-neutral-800 px-3 py-1.5 text-sm text-neutral-300 hover:bg-neutral-900"
          >
            <LogOut className="h-4 w-4" />
            Salir
          </button>
        </div>
      </header>

      {/* Modal / ventanita móvil */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-full max-w-sm space-y-5 rounded-2xl bg-[#101010] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-neutral-400">Opciones</p>
                <h2 className="text-base font-medium">Espacio y sesión</h2>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-900 hover:text-white"
                aria-label="Cerrar menú"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="mobile-tenant-select"
                className="block text-xs text-neutral-400"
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
                className="w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-3 text-sm outline-none focus:border-neutral-600"
              >
                {memberships.map((m) => (
                  <option key={m.tenant_id} value={m.tenant_id}>
                    {m.tenants?.name ?? m.tenant_id}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-neutral-800 px-4 py-2.5 text-sm text-neutral-200 transition hover:bg-neutral-900"
            >
              <LogOut className="h-4 w-4" />
              Salir
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {QUADRANTS.map((q) => {
          const qTasks = visibleTasks.filter((t) => t.quadrant === q.id);

          return (
            <section
              key={q.id}
              className="flex flex-col rounded-xl bg-neutral-900/60 p-4"
            >
              <div className="mb-3 flex items-baseline justify-between">
                <div>
                  <h2 className="">{q.title}</h2>
                  <p className="text-xs text-neutral-400">{q.subtitle}</p>
                </div>
                <span className="text-xs text-neutral-500">{qTasks.length}</span>
              </div>

              <div className="mb-3 flex gap-2">
                <input
                  value={drafts[q.id]}
                  onChange={(e) =>
                    setDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  onKeyDown={(e) => e.key === "Enter" && addTask(q.id)}
                  placeholder="Nueva tarea..."
                  className="flex-1 rounded-lg bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-neutral-500"
                />
                <button
                  type="button"
                  onClick={() => addTask(q.id)}
                  className="rounded-lg bg-neutral-700 px-3 py-2 text-white hover:bg-neutral-600"
                  aria-label={`Agregar a ${q.title}`}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <ul className="space-y-2 pt-4">
                {qTasks.map((task) => (
                  <li
                    key={task.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-neutral-900 px-3 py-2 text-sm"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTask(task)}
                      className="flex flex-1 items-center gap-2.5 text-left"
                    >
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded border ${
                          task.completed
                            ? "border-white bg-white text-neutral-950"
                            : "border-neutral-600"
                        }`}
                      >
                        {task.completed && <Check className="h-3 w-3" />}
                      </span>
                      <span
                        className={
                          task.completed ? "line-through text-neutral-500" : ""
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
                      className="rounded-lg bg-neutral-900 px-2 py-1 text-xs text-neutral-300"
                    >
                      {QUADRANTS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.title}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      className="p-1 text-neutral-500 hover:text-red-400"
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
  );
}