"use client";

import { motion } from "framer-motion";
import {
  FiPenTool,
  FiInstagram,
  FiImage,
  FiTrendingUp,
  FiGlobe,
  FiBriefcase,
} from "react-icons/fi";

const services = [
  {
    title: "Brand Identity",
    desc: "We craft memorable brand systems that stand out.",
    icon: <FiPenTool />,
  },
  {
    title: "Social Media",
    desc: "We grow your presence with strategic content.",
    icon: <FiInstagram />,
  },
  {
    title: "Content Creation",
    desc: "High-quality visuals that capture attention.",
    icon: <FiImage />,
  },
  {
    title: "Paid Ads",
    desc: "Performance-driven campaigns that convert.",
    icon: <FiTrendingUp />,
  },
  {
    title: "Web Design",
    desc: "Modern, responsive websites that sell.",
    icon: <FiGlobe />,
  },
  {
    title: "Strategy",
    desc: "Data-driven plans for scalable growth.",
    icon: <FiBriefcase />,
  },
];

export default function Services() {
  return (
    <section className="py-16 md:py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-semibold text-[#0F172A]">
            Our Services
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            We combine creativity and strategy to help your brand grow.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-6 rounded-2xl border border-gray-200 
              hover:shadow-2xl hover:-translate-y-2 
              transition-all duration-300 bg-white"
            >
              
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#8C2F2F]/10 text-[#8C2F2F] mb-4 text-xl">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-[#0F172A] mb-2">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}