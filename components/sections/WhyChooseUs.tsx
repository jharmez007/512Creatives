"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FiCheckCircle } from "react-icons/fi";

const points = [
  {
    title: "Strategy First",
    desc: "We don’t just design — we build with clear growth strategy behind every decision.",
  },
  {
    title: "Premium Quality",
    desc: "Every design is crafted to feel modern, clean, and built for real impact.",
  },
  {
    title: "Fast Delivery",
    desc: "We move quickly without sacrificing quality, so you see results faster.",
  },
  {
    title: "Results Driven",
    desc: "Our focus is simple — helping your brand attract, engage, and convert.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-[#123700] text-white" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight">
              Why Choose Us
            </h2>

            <p className="text-gray-300 mt-6 max-w-lg">
              We combine creativity, strategy, and execution to help brands grow
              faster and stand out in a crowded market.
            </p>

            {/* Points */}
            <div className="mt-8 space-y-6">
              {points.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  
                  <div className="text-[#8A6A3E] mt-1">
                    <FiCheckCircle size={20} />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 text-sm mt-1">
                      {item.desc}
                    </p>
                  </div>

                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            className="relative group"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#8A6A3E]/40 to-[#8C2F2F]/40 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
            
            <div className="relative w-full h-[400px] rounded-2xl bg-gradient-to-br from-[#8A6A3E]/30 to-[#8C2F2F]/30 overflow-hidden border border-[#8A6A3E]/20 shadow-2xl group-hover:shadow-[#8A6A3E]/30 group-hover:border-[#8A6A3E]/40 transition duration-500">
              
              <Image
                src="/images/why-choose-us-img.png"
                alt="Creative Agency Work"
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
                priority
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}