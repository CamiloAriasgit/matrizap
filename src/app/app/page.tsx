import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { EisenhowerMatrix } from "@/components/EisenhowerMatrix";

export const instant = false;

export default async function AppPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: memberships } = await supabase
    .from("tenant_members")
    .select("tenant_id, keyword, role, tenants(id, name)")
    .eq("user_id", user.id);

  const tenantIds = (memberships ?? []).map((m) => m.tenant_id);

  const { data: tasks } =
    tenantIds.length > 0
      ? await supabase
          .from("tasks")
          .select("id, tenant_id, title, quadrant, completed")
          .in("tenant_id", tenantIds)
          .order("created_at", { ascending: false })
      : { data: [] };

  const normalizedMemberships = (memberships ?? []).map((m) => ({
    tenant_id: m.tenant_id,
    keyword: m.keyword,
    role: m.role,
    tenants: Array.isArray(m.tenants) ? (m.tenants[0] ?? null) : m.tenants,
  }));

  return (
    <main className="min-h-screen bg-neutral-950">
      <EisenhowerMatrix
        memberships={normalizedMemberships}
        initialTasks={tasks ?? []}
        userEmail={user.email ?? ""}
      />
    </main>
  );
}