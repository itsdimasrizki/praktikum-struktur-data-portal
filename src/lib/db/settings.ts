import "server-only";

import { db } from "@/lib/db/client";

/** Status penguncian pengerjaan seluruh tugas secara global. */
export async function isSubmissionsLocked(): Promise<boolean> {
  const { data, error } = await db()
    .from("app_settings")
    .select("submissions_locked")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    if (
      error.code === "42P01" ||
      error.code === "PGRST205" ||
      error.message.includes("app_settings")
    ) {
      console.warn(
        "[settings] tabel app_settings belum tersedia:",
        error.message,
      );
      return false;
    }
    throw new Error(`Supabase: ${error.message}`);
  }

  return Boolean(data?.submissions_locked);
}

/** Mengubah status penguncian pengerjaan seluruh tugas secara global. */
export async function setSubmissionsLocked(
  locked: boolean,
  updatedBy: string,
): Promise<void> {
  const { error } = await db().from("app_settings").upsert(
    {
      id: 1,
      submissions_locked: locked,
      updated_by: updatedBy,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );

  if (error) throw new Error(`Supabase: ${error.message}`);
}
