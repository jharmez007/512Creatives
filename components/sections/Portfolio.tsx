"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Brand Identity for Fashion Brand",
    category: "Branding",
    image: "/images/portfolio-1.png",
  },
  {
    title: "Social Media Campaign",
    category: "Marketing",
    image: "/images/portfolio-2.png",
  },
  {
    title: "Website Design for Startup",
    category: "Web Design",
    image: "/images/portfolio-3.png",
  },
  {
    title: "Product Launch Campaign",
    category: "Advertising",
    image: "/images/portfolio-4.png",
  },
  {
    title: "Luxury Brand Visuals",
    category: "Content",
    image: "/images/portfolio-5.png",
  },
  {
    title: "Corporate Rebranding",
    category: "Branding",
    image: "/images/portfolio-6.png",
  },
];

export default function Portfolio() {
  return (
    <section className="py-16 md:py-24 bg-white" id="portfolio">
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
            Our Work
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            A glimpse into the brands we’ve helped grow and elevate.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl"
            >
              
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[260px] object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-6">
                
                <div>
                  <p className="text-sm text-gray-300">
                    {project.category}
                  </p>
                  <h3 className="text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <button className="bg-[#8C2F2F] text-white px-6 py-3 rounded-lg hover:opacity-90 transition">
            View Full Portfolio
          </button>
        </motion.div>

      </div>
    </section>
  );
}