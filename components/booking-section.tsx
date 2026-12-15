"use client";

import { useActionState } from "react";
import { createBooking, type BookingState } from "@/app/actions/booking";

const initialState: BookingState = { status: "idle", message: "" };

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", placeholder: "Your name", span: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com", span: true },
  { name: "guests", label: "Number of people", type: "number", min: 1, max: 20, placeholder: "2" },
  { name: "days", label: "Days", type: "number", min: 1, max: 60, placeholder: "5" },
] as const;

export function BookingSection() {
  const [state, formAction, pending] = useActionState(createBooking, initialState);

  return (
    <section id="book" className="border-t border-border bg-muted">
      <div className="mx-auto flex max-w-xl flex-col gap-8 px-5 py-20 md:py-24">
        <div className="flex flex-col gap-3 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Reserve</p>
          <h2 className="text-balance font-serif text-4xl text-primary">Book your stay</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Tell us who&apos;s coming and for how long. Our team will reply to confirm.
          </p>
        </div>

        {state.status === "success" ? (
          <div role="status" className="rounded-md border border-accent/60 bg-card p-6 text-center leading-relaxed text-card-foreground">
            {state.message}
          </div>
        ) : (
          <form action={formAction} noValidate className="grid grid-cols-2 gap-4 rounded-md border border-border bg-card p-6 md:p-8">
            {fields.map((field) => {
              const error = state.errors?.[field.name];
              const errorId = `${field.name}-error`;
              return (
                <div key={field.name} className={`flex flex-col gap-2 ${"span" in field ? "col-span-2" : "col-span-1"}`}>
                  <label htmlFor={field.name} className="text-sm font-medium text-foreground">
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    autoComplete={"autoComplete" in field ? field.autoComplete : undefined}
                    min={"min" in field ? field.min : undefined}
                    max={"max" in field ? field.max : undefined}
                    inputMode={field.type === "number" ? "numeric" : undefined}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                    className="h-11 rounded-md border border-input bg-background px-3 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring aria-[invalid=true]:border-destructive"
                  />
                  {error && (
                    <p id={errorId} className="text-sm text-destructive">
                      {error}
                    </p>
                  )}
                </div>
              );
            })}

            {state.status === "error" && !state.errors && (
              <p role="alert" className="col-span-2 text-sm text-destructive">
                {state.message}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="col-span-2 mt-2 h-12 rounded-md bg-primary font-medium tracking-wide text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-60"
            >
              {pending ? "Sending..." : "Request booking"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
