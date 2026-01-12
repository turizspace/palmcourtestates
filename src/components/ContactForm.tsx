"use client";
import { useState } from "react";

export default function ContactForm({ propertyId }: { propertyId?: string }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<null | "idle" | "sending" | "sent" | "error">(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, message, propertyId }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("sent");
        setName("");
        setContact("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-3">
      <input value={name} onChange={(e)=> setName(e.target.value)} className="border rounded px-4 py-2" placeholder="Your name" required />
      <input value={contact} onChange={(e)=> setContact(e.target.value)} className="border rounded px-4 py-2" placeholder="Phone or email" required />
      <textarea value={message} onChange={(e)=> setMessage(e.target.value)} className="border rounded px-4 py-2" placeholder="Message" />
      <button type="submit" disabled={status==="sending"} className="rounded-full bg-[#0b3d91] px-6 py-3 text-white">{status==="sending"? 'Sending...' : 'Send enquiry'}</button>
      {status==="sent" && <div className="text-sm text-green-600">Thanks — your message was sent.</div>}
      {status==="error" && <div className="text-sm text-red-600">An error occurred, try again later.</div>}
    </form>
  );
}
