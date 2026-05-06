"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitWaitlist } from "@/app/actions/submit-waitlist";

type WaitlistEmailFormProps = {
  source: "checkout" | "footer";
  submitLabel?: string;
  onSuccess?: () => void;
  idPrefix?: string;
};

export function WaitlistEmailForm({
  source,
  submitLabel = "Join waitlist",
  onSuccess,
  idPrefix = "waitlist",
}: WaitlistEmailFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(submitWaitlist, null);

  useEffect(() => {
    if (!state?.ok) return;
    formRef.current?.reset();
    onSuccess?.();
  }, [state?.ok, onSuccess]);

  const emailId = `${idPrefix}-email`;

  return (
    <form
      ref={formRef}
      action={formAction}
      className="flex w-full flex-col gap-3"
    >
      <input type="hidden" name="source" value={source} />
      <label htmlFor={emailId} className="sr-only">
        Email address
      </label>
      <input
        id={emailId}
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder="you@example.com"
        className="w-full rounded-xl border border-white/15 bg-background/80 px-4 py-3 text-sm text-foreground outline-none ring-bronze/40 placeholder:text-muted focus:border-bronze/50 focus:ring-2"
      />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-xl bg-bronze px-4 py-3 text-sm font-semibold text-background transition hover:bg-bronze-dim disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
      >
        {pending ? "Sending…" : submitLabel}
      </button>
      {state?.error ? (
        <p className="text-sm text-red-400" role="alert">
          {state.error}
        </p>
      ) : null}
      {state?.ok ? (
        <output className="block text-sm text-bronze" aria-live="polite">
          You’re on the list. We’ll be in touch.
        </output>
      ) : null}
    </form>
  );
}
