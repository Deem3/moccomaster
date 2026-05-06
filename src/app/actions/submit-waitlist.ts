"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export type WaitlistState = {
  ok?: boolean;
  error?: string;
};

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export async function submitWaitlist(
  _prevState: WaitlistState | null,
  formData: FormData,
): Promise<WaitlistState> {
  const emailRaw = formData.get("email");
  const sourceRaw = formData.get("source");
  const email = typeof emailRaw === "string" ? emailRaw.trim() : "";
  const source =
    typeof sourceRaw === "string" ? sourceRaw.slice(0, 64) : "checkout";

  if (!email) {
    return { error: "Please enter your email." };
  }

  if (!isValidEmail(email)) {
    return { error: "Please enter a valid email address." };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return {
      error: "Newsletter is temporarily unavailable. Please try again later.",
    };
  }

  try {
    const supabase = await createServerSupabaseClient();

    const { error } = await supabase.from("waitlist").insert({
      email,
      source: source.length > 0 ? source : "checkout",
    });

    if (error) {
      if (error.code === "23505") {
        return { ok: true };
      }

      console.error("waitlist insert failed", error.message);

      return {
        error: "Something went wrong. Please try again.",
      };
    }

    return { ok: true };
  } catch (err) {
    console.error("waitlist unexpected error", err);

    return {
      error: "Something went wrong. Please try again.",
    };
  }
}
