"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "./Icon";
import { company, enquiryOptions, telHref } from "@/lib/site";

type Status = "idle" | "sending" | "sent";

const field =
  "mt-1.5 block w-full min-h-12 rounded-xl border border-rule-strong bg-white px-4 text-base text-forest placeholder:text-muted/70 shadow-sm outline-none transition focus:border-leaf focus:ring-3 focus:ring-leaf/20";
const label = "text-[0.9rem] font-bold text-forest";

function Select({
  id,
  name,
  value,
  onChange,
  children,
  required,
  disabled,
}: {
  id: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        required={required}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`${field} appearance-none pr-10 disabled:bg-cream disabled:text-forest/45`}
      >
        {children}
      </select>
      <Icon name="chevron" className="pointer-events-none absolute top-1/2 right-3.5 mt-[3px] size-5 -translate-y-1/2 text-leaf" />
    </div>
  );
}

export function EnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const brands = enquiryOptions.find((o) => o.label === category)?.brands ?? [];

  // Any link on the page with data-enquiry pre-selects the category here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-enquiry]");
      if (link?.dataset.enquiry) {
        setCategory(link.dataset.enquiry);
        setBrand("");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    if (!form.reportValidity()) {
      setError("Please fill in the highlighted fields.");
      return;
    }
    setError("");
    setStatus("sending");
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v("name"),
          phone: v("phone"),
          email: v("email"),
          category: v("category"),
          brand: v("brand"),
          details: v("details"),
          company: v("company"),
          page: window.location.href,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "");
      form.reset();
      setCategory("");
      setBrand("");
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setError(
        (err instanceof Error && err.message) ||
          `We couldn't send your enquiry. Please call or WhatsApp us on ${company.phoneDisplay}.`,
      );
    }
  };

  if (status === "sent") {
    return (
      <div
        className="rounded-3xl border border-rule bg-white p-5 text-muted shadow-lift sm:p-9"
        role="status"
        aria-live="polite"
      >
        <span className="grid size-14 place-items-center rounded-full bg-leaf/10 text-leaf">
          <Icon name="check" className="size-7" />
        </span>
        <h3 className="mt-5 text-2xl font-extrabold sm:text-[1.7rem]">Thank you, we&apos;ve got your enquiry</h3>
        <p className="mt-2 text-[0.95rem]">
          Our team will call you back shortly with the best options for your budget. Need it sooner? Call us on{" "}
          <a href={telHref} className="font-bold text-leaf underline underline-offset-2">
            {company.phoneDisplay}
          </a>
          .
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-6 px-5">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      className="relative rounded-3xl border border-rule bg-white p-5 text-muted shadow-lift sm:p-9"
      aria-labelledby="form-title"
    >
      <div className="text-center">
        <p className="eyebrow">Enquiry form</p>
        <h3 id="form-title" className="mt-4 text-2xl font-extrabold sm:text-[1.7rem]">
          Send an enquiry
        </h3>
        <p className="mt-1 text-[0.95rem]">Fill this in and our team will get back to you shortly.</p>
      </div>

      {/* Honeypot for spam bots: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={label}>
            Name <span className="text-accent-ink">*</span>
          </label>
          <input id="f-name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="f-phone" className={label}>
            Mobile <span className="text-accent-ink">*</span>
          </label>
          <input
            id="f-phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            pattern={"[\\+0-9 \\(\\)\\-]{8,20}"}
            title="Enter a valid mobile number"
            className={field}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-email" className={label}>
            Email
          </label>
          <input id="f-email" name="email" type="email" autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="f-category" className={label}>
            Looking for <span className="text-accent-ink">*</span>
          </label>
          <Select
            id="f-category"
            name="category"
            value={category}
            required
            onChange={(v) => {
              setCategory(v);
              setBrand("");
            }}
          >
            <option value="">Select a category</option>
            {enquiryOptions.map((o) => (
              <option key={o.label}>{o.label}</option>
            ))}
          </Select>
        </div>
        <div>
          <label htmlFor="f-brand" className={label}>
            Brand
          </label>
          <Select id="f-brand" name="brand" value={brand} onChange={setBrand} disabled={brands.length === 0}>
            <option value="">{brands.length ? "Any brand" : category ? "Not applicable" : "Choose a category first"}</option>
            {brands.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </Select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-details" className={label}>
            Details
          </label>
          <textarea
            id="f-details"
            name="details"
            rows={4}
            placeholder="Model, configuration, quantity or budget: anything that helps us help you."
            className={`${field} py-3`}
          />
        </div>
      </div>

      <p role="alert" className="mt-3 min-h-5 text-sm font-medium text-red-700">
        {error}
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-leaf mt-2 w-full px-3 disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? (
          "Sending…"
        ) : (
          <>
            Enquire Now <Icon name="arrow" className="size-5" />
          </>
        )}
      </button>
      <p className="mt-3 text-center text-[0.8rem] text-muted">
        By sending this, you agree to our{" "}
        <a href="/privacy" className="font-semibold text-forest underline underline-offset-2 hover:text-leaf">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
