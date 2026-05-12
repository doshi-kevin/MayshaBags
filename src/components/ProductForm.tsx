"use client";

import { useFormState, useFormStatus } from "react-dom";
import type { ActionState } from "@/app/admin/actions";

type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  priceCents: number;
  color: string;
  category: string;
  stock: number;
  featured: boolean;
};

type Props = {
  action: (state: ActionState, fd: FormData) => Promise<ActionState>;
  initial?: Product;
  submitLabel: string;
};

export function ProductForm({ action, initial, submitLabel }: Props) {
  const [state, formAction] = useFormState<ActionState, FormData>(action, { ok: false });

  return (
    <form action={formAction} className="card p-8 max-w-3xl hover:!translate-y-0 hover:!shadow-none">
      {state?.error && (
        <div className="mb-6 p-4 rounded-lg border-[1.5px] border-[color:var(--color-ink)] bg-[color:var(--color-lime)]">
          <strong>Heads up:</strong> {state.error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Name" required>
          <input
            name="name"
            required
            maxLength={120}
            defaultValue={initial?.name}
            className="input"
            placeholder="Cloud Tote — Lime"
          />
        </Field>

        <Field label="Slug" hint="Optional, auto-generated from name">
          <input
            name="slug"
            defaultValue={initial?.slug}
            className="input"
            placeholder="cloud-tote-lime"
          />
        </Field>

        <Field label="Category" required>
          <input
            name="category"
            required
            list="categories"
            defaultValue={initial?.category}
            className="input"
            placeholder="Tote"
          />
          <datalist id="categories">
            <option>Tote</option>
            <option>Backpack</option>
            <option>Crossbody</option>
            <option>Belt</option>
            <option>Pouch</option>
            <option>Travel</option>
          </datalist>
        </Field>

        <Field label="Price (USD)" required>
          <input
            name="priceDollars"
            type="number"
            step="0.01"
            min="0"
            required
            defaultValue={initial ? (initial.priceCents / 100).toFixed(2) : ""}
            className="input"
            placeholder="148.00"
          />
        </Field>

        <Field label="Stock" required>
          <input
            name="stock"
            type="number"
            min="0"
            step="1"
            required
            defaultValue={initial?.stock ?? 0}
            className="input"
            placeholder="24"
          />
        </Field>

        <Field label="Color (hex)" required>
          <div className="flex items-center gap-3">
            <input
              name="color"
              required
              pattern="^#[0-9A-Fa-f]{6}$"
              defaultValue={initial?.color ?? "#D4FF3A"}
              className="input"
              placeholder="#D4FF3A"
            />
          </div>
        </Field>
      </div>

      <Field label="Description" required className="mt-6">
        <textarea
          name="description"
          rows={5}
          required
          maxLength={2000}
          defaultValue={initial?.description}
          className="input"
          placeholder="What's special about this bag?"
        />
      </Field>

      <label className="mt-6 inline-flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={initial?.featured}
          className="w-5 h-5 accent-[color:var(--color-lime)]"
        />
        <span>Feature on homepage</span>
      </label>

      <div className="mt-10 flex items-center gap-3">
        <SubmitButton label={submitLabel} />
        <a href="/admin/products" className="btn-outline">
          Cancel
        </a>
      </div>

      <style>{`
        .input {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1.5px solid var(--color-ink);
          border-radius: 0.75rem;
          background: var(--color-surface);
          font-family: inherit;
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  children,
  required,
  hint,
  className,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  hint?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="block text-sm font-bold mb-1.5">
        {label}
        {required && <span className="text-[color:var(--color-ink-muted)]"> *</span>}
      </span>
      {children}
      {hint && (
        <span className="block text-xs text-[color:var(--color-ink-muted)] mt-1">{hint}</span>
      )}
    </label>
  );
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary disabled:opacity-40">
      {pending ? "Saving…" : label}
    </button>
  );
}
