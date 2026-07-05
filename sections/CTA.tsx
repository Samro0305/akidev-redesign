"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="bg-red-600 py-24">
      <div className="max-w-5xl mx-auto text-center px-6">

        <h2 className="text-5xl font-bold text-white">
          Ready To Transform Your Business?
        </h2>

        <p className="text-red-100 text-lg mt-6 max-w-2xl mx-auto">
          Partner with Akidev to accelerate growth through
          enterprise technology solutions, digital innovation
          and offshore staffing.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-10 bg-white text-red-600 px-8 py-4 rounded-xl font-semibold"
        >
          Schedule Consultation
        </motion.button>

      </div>
    </section>
  );
}