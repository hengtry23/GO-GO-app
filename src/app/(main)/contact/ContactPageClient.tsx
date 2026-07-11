"use client";

import { useState, type SubmitEvent } from "react";
import { Mail, MapPin, CheckCircle2 } from "lucide-react";

export default function ContactPageClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6  pt-32 pb-24 flex flex-col justify-start items-start gap-16">
      <div className="self-stretch flex flex-col justify-start items-start gap-4">
        <h1 className="self-stretch text-stone-900 dark:text-zinc-100 text-5xl font-bold leading-14">
          Contact Us
        </h1>
        <p className="max-w-2xl text-neutral-700 dark:text-zinc-400 text-lg font-normal leading-7">
          Have a question about a destination, a travel package, or GOGO itself?
          We&apos;d love to hear from you.
        </p>
      </div>

      <div className="self-stretch grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="flex flex-col justify-start items-start gap-6">
          <div className="flex items-start gap-4">
            <div className="size-12 shrink-0 rounded-2xl bg-emerald-900 flex items-center justify-center">
              <Mail className="size-5 text-white" />
            </div>
            <div className="flex flex-col justify-start items-start">
              <h3 className="text-stone-900 dark:text-zinc-100 text-lg font-semibold leading-7">
                Email
              </h3>
              <p className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
                hello@gogo-cambodia.com
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="size-12 shrink-0 rounded-2xl bg-emerald-900 flex items-center justify-center">
              <MapPin className="size-5 text-white" />
            </div>
            <div className="flex flex-col justify-start items-start">
              <h3 className="text-stone-900 dark:text-zinc-100 text-lg font-semibold leading-7">
                Based In
              </h3>
              <p className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
                Phnom Penh, Cambodia
              </p>
            </div>
          </div>
        </div>

        <div className="self-stretch p-8 bg-orange-50 dark:bg-zinc-800 rounded-4xl">
          {submitted ? (
            <div className="flex flex-col justify-center items-center gap-3 py-8 text-center">
              <CheckCircle2 className="size-10 text-emerald-900" />
              <h3 className="text-stone-900 dark:text-zinc-100 text-xl font-semibold leading-7">
                Message sent
              </h3>
              <p className="text-neutral-700 dark:text-zinc-400 text-base font-normal leading-6">
                Thanks for reaching out — we&apos;ll get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 text-emerald-900 dark:text-emerald-400 text-sm font-medium leading-5 tracking-tight hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col justify-start items-start gap-4"
            >
              <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-stone-900 dark:text-zinc-100 text-sm font-medium leading-5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="self-stretch px-4 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-neutral-700 dark:text-zinc-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-900/20"
                />
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-stone-900 dark:text-zinc-100 text-sm font-medium leading-5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="self-stretch px-4 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-neutral-700 dark:text-zinc-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-900/20"
                />
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-stone-900 dark:text-zinc-100 text-sm font-medium leading-5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="self-stretch px-4 py-2.5 rounded-xl border border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-neutral-700 dark:text-zinc-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-900/20 resize-none"
                />
              </div>
              <button
                type="submit"
                className="mt-2 px-6 py-3 bg-emerald-900 rounded-full text-white text-sm font-medium leading-5 tracking-tight hover:bg-emerald-800 transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
