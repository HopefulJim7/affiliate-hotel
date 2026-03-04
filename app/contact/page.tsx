"use client";
import { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
      company: formData.get("company") as string, // honeypot
    };

    if (data.company) {
      toast.error("Spam detected. Submission blocked.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok) {
        toast.success(result.message || "Message sent!");
        form.reset();
      } else {
        toast.error(result.message || "Failed to send message.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-white text-gray-800 min-h-screen px-6 py-12 flex flex-col items-center">
      <Toaster position="top-right" />

      <section className="w-full max-w-3xl text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-black">Contact Us</h1>
        <p className="text-lg mb-6">
          We would love to hear from you! Whether you have a question, feedback, or partnership inquiry — reach out anytime.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white rounded-lg shadow-md p-6 space-y-4 text-black"
        autoComplete="off"
      >
        {/* Honeypot Field */}
        <div className="hidden">
          <label htmlFor="company">Company</label>
          <input type="text" id="company" name="company" autoComplete="off" />
        </div>

        <div>
          <label htmlFor="name" className="block font-semibold mb-1">Your Name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full border border-gray-400 focus:border-sky-500 rounded-full px-4 py-2 outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="block font-semibold mb-1">Your Email</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full border border-gray-400 focus:border-sky-500 rounded-full px-4 py-2 outline-none"
          />
        </div>
        <div>
          <label htmlFor="message" className="block font-semibold mb-1">Your Message</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full border border-gray-400 focus:border-sky-500 rounded px-4 py-2 outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-[#1E90FF] text-white px-6 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      {/* Contact Info and Social Links */}
      <section className="mt-12 text-center space-y-4">
        <p><strong>Email:</strong>{" "}
          <a href="mailto:support@globalhotelaffiliate.com" className="text-[#1E90FF] hover:underline">
            support@globalhotelaffiliate.com
          </a>
        </p>
        <p><strong>Phone:</strong>{" "}
          <a href="tel:+254712345678" className="text-[#1E90FF] hover:underline">
            +254 712 345 678
          </a>
        </p>
        <p><strong>Follow Us:</strong></p>
        <div className="flex justify-center space-x-6 text-2xl">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[#1877F2] hover:scale-110 transition-transform duration-200"><FaFacebookF /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#E4405F] hover:scale-110 transition-transform duration-200"><FaInstagram /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#1DA1F2] hover:scale-110 transition-transform duration-200"><FaTwitter /></a>
        </div>
      </section>

      {/* Live Chat */}
      <section className="mt-16 text-center">
        <div className="bg-slate-100 border border-gray-300 rounded-lg p-4 shadow-sm max-w-md mx-auto">
          <p className="text-sm text-black">💬 Need help? Chat with a live agent now.</p>
          <button type="button" className="bg-[#1E90FF] text-white px-4 py-2 rounded hover:bg-blue-600 transition mt-2">
            Start Chat
          </button>
        </div>
      </section>
    </main>
  );
}