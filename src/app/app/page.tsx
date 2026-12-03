import { supabaseServer } from "@/lib/supabase/server";
export default async function Dash() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  return <main className="p-10"><h1 data-testid="welcome">Welcome back, {user?.user_metadata?.full_name || user?.email}</h1>
    <form action="/auth/signout" method="post"><button>Sign out</button></form></main>;
}
