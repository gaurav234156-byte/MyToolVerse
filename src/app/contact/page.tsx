"use client";

import * as React from "react";
import { Mail, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = React.useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Message could not be sent.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <div className="container max-w-xl py-16">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Contact us</h1>
      <p className="mt-3 text-muted-foreground">Found a bug, have a tool request, or just want to say hi? Send a message and we&apos;ll get back to you.</p>
      <div className="mt-6 flex items-center gap-2 rounded-xl bg-surface px-4 py-3 text-sm text-muted-foreground">
        <Mail className="h-4 w-4 text-primary" /> support@mytoolverse.com
      </div>
      {status === "sent" ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-6 py-12 text-center">
          <CheckCircle2 className="h-8 w-8 text-success" />
          <p className="font-medium">Message received</p>
          <p className="text-sm text-muted-foreground">Thanks for reaching out. Your message was successfully submitted.</p>
          <Button variant="outline" onClick={() => setStatus("idle")}>Send another message</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium">Name</label>
            <Input id="name" name="name" required maxLength={100} placeholder="Your name" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <Input id="email" name="email" type="email" required maxLength={254} placeholder="you@example.com" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <textarea id="message" name="message" required maxLength={5000} rows={5} placeholder="How can we help?" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring" />
          </div>
          {status === "error" && (
            <p role="alert" className="flex items-start gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{error}</p>
          )}
          <Button type="submit" className="mt-2 self-start" disabled={status === "sending"}>
            {status === "sending" ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending…</> : "Send message"}
          </Button>
          <p className="text-xs text-muted-foreground">If the contact service is unavailable, the form will show an error instead of claiming your message was sent.</p>
        </form>
      )}
    </div>
  );
}
