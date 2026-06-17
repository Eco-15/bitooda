"use client";

import { useActionState, useRef } from "react";
import { submitApplication, type ApplicationState } from "@/app/careers/[slug]/actions";

const initialState: ApplicationState = { ok: false, message: "" };

const labelCls = "font-mono text-[0.7rem] uppercase tracking-[0.16em] text-faint";
const inputCls =
  "mt-2 w-full bg-paper border border-line px-4 py-3 text-base text-ink placeholder-faint focus:border-ink focus:outline-none transition-colors";
const fileCls =
  "mt-2 w-full bg-paper border border-line px-4 py-3 text-sm text-muted file:mr-4 file:rounded-none file:border file:border-ink file:bg-paper file:px-4 file:py-2 file:text-xs file:font-mono file:uppercase file:tracking-[0.14em] file:text-ink hover:file:bg-ink hover:file:text-paper file:cursor-pointer cursor-pointer focus:border-ink focus:outline-none transition-colors";

export function ApplicationForm({ roleSlug }: { roleSlug: string }) {
  const [state, formAction, pending] = useActionState(submitApplication, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  if (state.ok) {
    return (
      <div className="border border-ink p-9">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">Received</p>
        <p className="mt-4 display text-2xl">{state.message}</p>
        <button
          type="button"
          onClick={() => {
            formRef.current?.reset();
            // Reload to reset useActionState
            window.location.reload();
          }}
          className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-ink hover:opacity-60"
        >
          ← Back to form
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} action={formAction} className="space-y-8">
      <input type="hidden" name="role_slug" value={roleSlug} />

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="full_name" className={labelCls}>
            Full name *
          </label>
          <input
            id="full_name"
            name="full_name"
            type="text"
            required
            autoComplete="name"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelCls}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="linkedin_url" className={labelCls}>
            LinkedIn URL
          </label>
          <input
            id="linkedin_url"
            name="linkedin_url"
            type="url"
            placeholder="https://www.linkedin.com/in/…"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label htmlFor="portfolio_url" className={labelCls}>
          Portfolio / Website
        </label>
        <input
          id="portfolio_url"
          name="portfolio_url"
          type="url"
          placeholder="https://…"
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="cover_letter" className={labelCls}>
          Why BitOoda?
        </label>
        <textarea
          id="cover_letter"
          name="cover_letter"
          rows={6}
          className={inputCls}
          placeholder="Tell us briefly what draws you to this role."
        />
      </div>

      <div>
        <label htmlFor="resume" className={labelCls}>
          Resume (PDF or Word, max 5 MB)
        </label>
        <input
          id="resume"
          name="resume"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className={fileCls}
        />
      </div>

      {!state.ok && state.message && (
        <p className="border-l-2 border-ink pl-4 py-2 text-sm text-ink">{state.message}</p>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={pending}
          className="bg-ink text-paper px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {pending ? "Submitting…" : "Submit application →"}
        </button>
      </div>
    </form>
  );
}
