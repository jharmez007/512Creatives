"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { useCalendly } from "@/lib/calendly-context";

export default function Hero() {
  const { setOpen } = useCalendly();

  return (
    <section className="section pt-28" id="home">
      <div className="container grid md:grid-cols-2 gap-lg py-8 items-center">
        
        {/* LEFT: TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="h1 leading-tight">
            We Build Brands That <span className="text-primary">Grow</span>
          </h1>

          <p className="body mt-6 max-w-lg">
            We help businesses grow through creative storytelling, smart strategy,
            and data-driven social media marketing.
          </p>

          {/* CTA */}
          <div className="mt-8 flex gap-4 flex-wrap">
            <button
              onClick={() => setOpen(true)}
              className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition"
            >
              Book a Call
            </button>

            <Link
              href="#portfolio"
              className="border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white transition"
            >
              View Work
            </Link>
          </div>
        </motion.div>

        {/* RIGHT: IMAGE */}
        <div className="bg-white p-4 rounded-xl shadow-lg">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative w-full h-[400px] md:h-[500px]"
        >
            <Image
              src="/images/hero-img.png" // replace with your actual image
              alt="Creative Agency Work"
              fill
              className="object-contain"
              priority
            />
        </motion.div>
          </div>
      </div>
    </section>
  );
}