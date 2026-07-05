"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-50 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="text-red-600 font-semibold tracking-wide">
            CONTACT US
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4 text-slate-900">
            Let&apos;s Build Something Great Together
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto text-lg">
            Connect with our team to discuss enterprise
            technology solutions, digital transformation
            initiatives and offshore staffing services.
          </p>

        </div>

        {/* Content */}

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">

          {/* LEFT CARD */}

          <div className="bg-slate-900 text-white rounded-3xl p-10 flex flex-col justify-between">

            <div>

              <h3 className="text-3xl font-bold mb-4">
                Contact Information
              </h3>

              <p className="text-slate-300 mb-10">
                Reach out to discuss your business goals,
                project requirements or staffing needs.
              </p>

              <div className="space-y-8">

                <div>
                  <p className="text-red-400 font-semibold mb-1">
                    Email
                  </p>

                  <p className="text-slate-200">
                    info@akidev.com
                  </p>
                </div>

                <div>
                  <p className="text-red-400 font-semibold mb-1">
                    Phone
                  </p>

                  <p className="text-slate-200">
                    +1 (000) 000-0000
                  </p>
                </div>

                <div>
                  <p className="text-red-400 font-semibold mb-1">
                    Location
                  </p>

                  <p className="text-slate-200">
                    Coimbatore, Tamil Nadu, India
                  </p>
                </div>

              </div>

            </div>

            <div className="mt-12 pt-8 border-t border-slate-700">
              <p className="text-slate-400 text-sm">
                AKIDEV delivers enterprise software,
                mobile applications, staffing solutions
                and digital transformation services.
              </p>
            </div>

          </div>

          {/* RIGHT CARD */}

          <motion.form
            whileHover={{ scale: 1.01 }}
            className="bg-white rounded-3xl p-10 shadow-lg border border-gray-100"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-8">
              Send Us A Message
            </h3>

            <div className="grid gap-5">

              <input
                type="text"
                placeholder="Full Name"
                className="border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-500"
              />

              <input
                type="text"
                placeholder="Company Name"
                className="border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-500"
              />

              <textarea
                rows={6}
                placeholder="Tell us about your project"
                className="border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-red-500"
              />

              <button
                type="submit"
                className="bg-red-600 text-white py-4 rounded-xl font-semibold hover:bg-red-700 transition"
              >
                Send Message
              </button>

            </div>
          </motion.form>

        </div>

      </div>
    </section>
  );
}