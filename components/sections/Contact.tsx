"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import { toast, Toaster } from "sonner";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
  name: "",
  email: "",
  message: "",
});

  return (
    <>
      <Toaster position="bottom-center" />
      <section
        className="py-16 md:py-24 bg-gray-50"
        id="contact"
      >
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-semibold text-[#0F172A]">
              Let’s Work Together
            </h2>

            <p className="text-gray-600 mt-4 max-w-md">
              Have a project in mind? Fill out the form and we’ll get back to you within 24 hours.
            </p>

            <div className="mt-6 space-y-2 text-sm">
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex items-center gap-2 text-gray-800"
                viewport={{ once: true }}
              >
                <FiMapPin /> Lagos, Nigeria
              </motion.p>

              <motion.p
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="flex items-center gap-2 text-gray-800"
                viewport={{ once: true }}
              >
                <FiMail /> 5.12creativeagency@zohomail.com
              </motion.p>

              <motion.p
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="flex items-center gap-2 text-gray-800"
                viewport={{ once: true }}
              >
                <FiPhone /> +234 701 999 2501
              </motion.p>
            </div>
          </motion.div>

          {/* RIGHT (FORM) */}
          <form
            className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);

              try {
                const res = await fetch("/api/contact", {
                  method: "POST",
                  body: JSON.stringify(form),
                });

                const data = await res.json();

                if (data.success) {
                  toast.success("Message sent successfully!");
                  setForm({ name: "", email: "", message: "" });
                } else {
                  toast.error("Something went wrong. Please try again.");
                }
              } catch (err) {
                toast.error("Error sending message. Please try again.");
              }

              setLoading(false);
            }}
          >
            {/* Name */}
            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-3 text-gray-800 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8C2F2F]"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Your Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full p-3 text-gray-800 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8C2F2F]"
            />

            {/* Message */}
            <textarea
              placeholder="Tell us about your project..."
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full p-3 text-gray-800 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8C2F2F]"
            />

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#8C2F2F] text-white py-3 rounded-lg hover:opacity-90 transition disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

        </div>
      </div>
    </section>
    </>
  );
}