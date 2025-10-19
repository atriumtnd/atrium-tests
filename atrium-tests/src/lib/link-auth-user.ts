// src/lib/link-auth-user.ts
import { getServerSupabase } from "./supabaseServer";

export async function linkAuthUserToPublicProfile() {
  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  await supabase
    .from("users_public")
    .upsert(
      {
        id: user.id,                         // canônico = auth.uid()
        email: user.email || "",
        name: (user.user_metadata as any)?.name || "",
        lgpd_consent: true,
        consent_version: "v1",
      },
      { onConflict: "id" }
    );
}
