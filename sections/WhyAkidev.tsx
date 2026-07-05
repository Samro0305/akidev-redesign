"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const features = [
  "Enterprise Technology Expertise",
  "Global Delivery Capability",
  "Innovation Driven Approach",
  "Dedicated Client Support",
  "Scalable Staffing Solutions",
  "Long-Term Strategic Partnerships",
];

export default function WhyAkidev() {
  return (
    <section className="bg-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Image
              src="/images/why-akidev.jpg"
              alt="Why Akidev"
              width={700}
              height={500}
              className="rounded-3xl shadow-2xl w-full h-auto object-cover"
            />
          </motion.div>

          {/* RIGHT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <span className="text-red-600 font-semibold tracking-wide">
              WHY AKIDEV
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold mt-4 text-slate-900">
              Your Trusted Technology Partner
            </h2>

            <p className="text-gray-600 mt-6 text-lg leading-relaxed">
              We help organizations accelerate growth through
              enterprise technology solutions, skilled talent,
              digital transformation and long-term partnerships.
            </p>

            <div className="mt-10 space-y-5">

              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold">
                    ✓
                  </div>

                  <span className="text-lg font-medium text-slate-800">
                    {feature}
                  </span>
                </div>
              ))}

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}