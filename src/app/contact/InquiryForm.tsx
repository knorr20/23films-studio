"use client";

import { useState, type FormEvent } from "react";
import { formatBrief, parseInquiry } from "@/lib/inquiry";
import { siteConfig } from "@/data/site";
import s from "./contact.module.css";

const preview = process.env.NEXT_PUBLIC_REVIEW === "1";
export function InquiryForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [draft, setDraft] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = parseInquiry(Object.fromEntries(new FormData(form)));
    if (!data) {
      setStatus("Check your email and include a few words about your project.");
      return;
    }
    if (preview) {
      setStatus("Preview only. Your brief looks good. No email was sent.");
      return;
    }
    setSending(true); setStatus(""); setDraft("");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data), signal: AbortSignal.timeout(16000),
      });
      if (!res.ok || !(await res.json()).ok) throw Error();
      setStatus("Thank you. Your brief has been sent to 23 Films.");
      form.reset();
    } catch {
      setStatus("We couldn’t confirm delivery. Your brief is still here. You can send it by email.");
      setDraft("mailto:" + siteConfig.email + "?subject=Project%20inquiry&body=" + encodeURIComponent(formatBrief(data)));
    } finally { setSending(false); }
  }
  return (
    <form className={s.form} method="post" action="/api/inquiry" onSubmit={submit}
      onChange={() => { setStatus(""); setDraft(""); }} aria-label="Project inquiry">
      <fieldset disabled={sending}>
        <label>Your email
          <input name="email" type="email" placeholder="you@company.com" autoComplete="email" maxLength={200} required />
        </label>
        <label>Project brief
          <textarea name="note" placeholder="What are you making? Include any references or links." rows={4} maxLength={3000} required />
        </label>
        <div className={s.row}>
          <label>Timeline <span>(optional)</span><input name="timing" placeholder="Shoot or launch date" maxLength={100} /></label>
          <label>Budget <span>(optional)</span><input name="budget" placeholder="Range or undecided" maxLength={100} /></label>
        </div>
        <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <div className={s.submit}>
          <button type="submit">{sending ? "Sending…" : "Send brief"}</button>
          {preview && <span>Preview only. Email delivery is off.</span>}
        </div>
      </fieldset>
      <p role="status">{status} {draft && <a href={draft}>Open email draft</a>}</p>
    </form>
  );
}
