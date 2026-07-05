"use client";

import { motion } from "framer-motion";

export default function Stats() {
  const stats = [
    {
      number: "150+",
      label: "Projects Delivered",
    },
    {
      number: "50+",
      label: "Enterprise Clients",
    },
    {
      number: "10+",
      label: "Years Experience",
    },
    {
      number: "24/7",
      label: "Global Support",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-6">
      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((item) => (
          <motion.div
            key={item.label}
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
            className="bg-white p-8 rounded-2xl shadow-md border border-gray-100"
          >
            <h3 className="text-4xl font-bold text-red-600">
              {item.number}
            </h3>

            <p className="text-gray-600 mt-3">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}