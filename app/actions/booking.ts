"use server";

import { db } from "@/lib/db";
import { bookings } from "@/lib/db/schema";

export type BookingState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"name" | "email" | "guests" | "days", string>>;
};

const N8N_WEBHOOK_URL =
  "https://abdoblus.app.n8n.cloud/webhook/2723ec12-59a7-4810-ad14-5b52900df518";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseWholeNumber(value: FormDataEntryValue | null) {
  const text = typeof value === "string" ? value.trim() : "";
  return /^\d+$/.test(text) ? Number(text) : NaN;
}

export async function createBooking(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const rawName = formData.get("name");
  const rawEmail = formData.get("email");
  const name = typeof rawName === "string" ? rawName.trim() : "";
  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
  const guests = parseWholeNumber(formData.get("guests"));
  const days = parseWholeNumber(formData.get("days"));

  const errors: BookingState["errors"] = {};
  if (name.length < 2 || name.length > 100) errors.name = "Please enter your full name.";
  if (!EMAIL_PATTERN.test(email) || email.length > 254) errors.email = "Please enter a valid email.";
  if (!Number.isInteger(guests) || guests < 1 || guests > 20) errors.guests = "Between 1 and 20 guests.";
  if (!Number.isInteger(days) || days < 1 || days > 60) errors.days = "Between 1 and 60 days.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors };
  }

  try {
    await db.insert(bookings).values({ name, email, guests, days });
  } catch (error) {
    console.error("Booking insert failed:", error);
    return { status: "error", message: "We couldn't save your request. Please try again." };
  }

  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, guests, days, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.error("n8n webhook responded with status", response.status);
  } catch (error) {
    // The booking is already saved, so a webhook outage should not fail the guest's request.
    console.error("n8n webhook request failed:", error);
  }

  return {
    status: "success",
    message: `Thank you, ${name}. We'll contact you at ${email} to confirm your stay.`,
  };
}
