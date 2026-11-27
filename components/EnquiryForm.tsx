"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon, WhatsAppGlyph } from "./Icon";
import { company, enquiryOptions, waHref } from "@/lib/site";

type Channel = "email" | "whatsapp";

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

  const send = (channel: Channel) => (e?: FormEvent) => {
    e?.preventDefault();
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) {
      setError("Please fill in the highlighted fields.");
      return;
    }
    setError("");
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const body = [
      `Name: ${v("name")}`,
      `Mobile: ${v("phone")}`,
      `Email: ${v("email") || "-"}`,
      `Looking for: ${v("category")}`,
      `Brand: ${v("brand") || "Any / not sure"}`,
      "",
      "Details:",
      v("details") || "-",
    ].join("\n");

    if (channel === "whatsapp") {
      window.open(waHref(`Hi SKV Infotech, I'd like to enquire.\n\n${body}`), "_blank", "noopener,noreferrer");
    } else {
      const subject = `Enquiry: ${v("category")}${v("brand") ? ` (${v("brand")})` : ""} – ${v("name")}`;
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={send("email")}
      className="rounded-3xl border border-rule bg-white p-5 text-muted shadow-lift sm:p-9"
      aria-labelledby="form-title"
    >
      <p className="eyebrow">Enquiry form</p>
      <h3 id="form-title" className="mt-4 text-2xl font-extrabold sm:text-[1.7rem]">
        Send an enquiry
      </h3>
      <p className="mt-1 text-[0.95rem]">Fill this in and we&apos;ll open a ready-to-send WhatsApp message or email.</p>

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
            pattern="[+0-9 ()\-]{8,}"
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

      <div className="mt-2 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => send("whatsapp")()} className="btn w-full bg-whatsapp px-3 text-forest shadow-soft hover:brightness-95">
          <WhatsAppGlyph className="size-5" /> WhatsApp
        </button>
        <button type="submit" className="btn-leaf w-full px-3">
          <Icon name="mail" className="size-5" /> Email us
        </button>
      </div>
    </form>
  );
}
