"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-8 pb-6">
      <div className="grid lg:grid-cols-2 gap-10 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-red-50 text-red-600 px-5 py-2 rounded-full text-sm font-medium">
            Enterprise Technology Partner
          </span>

          <h1 className="mt-5 text-4xl lg:text-5xl font-bold leading-[1.1] text-slate-900">
            Building Scalable Technology
<br />
<span className="text-red-600">
  Solutions For Growing Enterprises
</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed">
            Helping organizations scale through technology,
            talent, innovation and enterprise-grade solutions.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            {[
              "Integration",
              "Mobile Applications",
              "Content Management",
              "Offshore Staffing",
            ].map((item) => (
              <span
                key={item}
                className="bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-medium"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mt-10">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-red-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-red-700 transition"
            >
              Explore Services
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="border border-gray-300 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition"
            >
              Schedule Consultation
            </motion.button>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <Image
            src="/images/hero-team.jpg"
            alt="Akidev Team"
            width={700}
            height={500}
            priority
            className="w-full max-h-[500px] object-cover rounded-[32px] shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}