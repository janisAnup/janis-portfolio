"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.message.trim() ||
      !/^\S+@\S+\.\S+$/.test(form.email)
    ) {
      setStatus("Please enter your name, a valid email address, and a message.");
      return;
    }

    try {
      await emailjs.send(
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  {
    name: form.name,
    email: form.email,
    message: form.message,
  },
  {
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
  }
);

      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      const status = error?.status ?? "Unknown";
      const text = error?.text ?? error?.message ?? "Unknown EmailJS error";

      console.log("EmailJS status:", status);
      console.log("EmailJS message:", text);

      setStatus(`EmailJS Error ${status}: ${text}`);
    }
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-xl border border-slate-700 bg-slate-900 p-6"
    >
      <label className="block text-sm font-medium">
        Name
        <input
          required
          value={form.name}
          onChange={(event) =>
            setForm({ ...form, name: event.target.value })
          }
          className="mt-2 w-full rounded-md border border-slate-600 bg-slate-950 p-3 text-white outline-none focus:border-cyan-300"
        />
      </label>

      <label className="mt-4 block text-sm font-medium">
        Email
        <input
          required
          type="email"
          value={form.email}
          onChange={(event) =>
            setForm({ ...form, email: event.target.value })
          }
          className="mt-2 w-full rounded-md border border-slate-600 bg-slate-950 p-3 text-white outline-none focus:border-cyan-300"
        />
      </label>

      <label className="mt-4 block text-sm font-medium">
        Message
        <textarea
          required
          rows="5"
          value={form.message}
          onChange={(event) =>
            setForm({ ...form, message: event.target.value })
          }
          className="mt-2 w-full rounded-md border border-slate-600 bg-slate-950 p-3 text-white outline-none focus:border-cyan-300"
        />
      </label>

      <button
        type="submit"
        className="mt-5 rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-300"
      >
        Send Message
      </button>

      {status && (
        <p role="status" className="mt-4 text-sm text-cyan-200">
          {status}
        </p>
      )}
    </form>
  );
}