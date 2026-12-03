import { redirect } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { getUserAndProfile } from "@/lib/data";
export const dynamic = "force-dynamic";
export const metadata = { title: "Workspace", robots: { index: false } };
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { sb, user, profile } = await getUserAndProfile();
  if (!user || !profile) redirect("/login");
  const { count } = await sb.from("ov_notifications").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("read", false);
  return <AppShell name={profile.full_name ?? ""} email={user.email ?? ""} plan={profile.plan} unread={count ?? 0}>{children}</AppShell>;
}
