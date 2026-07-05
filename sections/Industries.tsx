"use client";

import { motion } from "framer-motion";

const industries = [
  {
    title: "Technology",
    icon: "💻",
    description:
      "Software development, cloud platforms and digital products.",
  },
  {
    title: "Healthcare",
    icon: "🏥",
    description:
      "Healthcare applications, compliance and digital transformation.",
  },
  {
    title: "Financial Services",
    icon: "📈",
    description:
      "Secure enterprise platforms, analytics and automation.",
  },
  {
    title: "Retail & E-Commerce",
    icon: "🛒",
    description:
      "Customer experience, commerce platforms and integrations.",
  },
  {
    title: "Manufacturing",
    icon: "🏭",
    description:
      "ERP systems, process automation and operational efficiency.",
  },
  {
    title: "Automotive",
    icon: "🚗",
    description:
      "Enterprise applications, staffing and digital innovation.",
  },
];

export default function Industries() {
  return (
    <section className="bg-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="text-red-600 font-semibold tracking-wide">
            INDUSTRIES WE SERVE
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4 text-slate-900">
            Driving Innovation Across Industries
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto text-lg">
            Delivering enterprise technology solutions, staffing and
            digital transformation services across diverse business sectors.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="bg-white border border-gray-100 rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center text-2xl mb-5">
                {industry.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {industry.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {industry.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
}