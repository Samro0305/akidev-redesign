"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const clients = [
  {
    name: "Accuray",
    logo: "/images/clients/accuray.png",
  },
  {
    name: "Yelp",
    logo: "/images/clients/yelp.png",
  },
  {
    name: "SolarCity",
    logo: "/images/clients/solarcity.png",
  },
  {
    name: "LeapFrog",
    logo: "/images/clients/leapfrog.png",
  },
  {
    name: "Trulia",
    logo: "/images/clients/trulia.png",
  },
  {
    name: "Protiviti",
    logo: "/images/clients/protiviti.png",
  },
];

export default function Clients() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-red-600 font-semibold">
            OUR CLIENTS
          </span>

          <h2 className="text-4xl font-bold mt-4 text-slate-900">
            Trusted By Industry Leaders
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Supporting organizations through technology,
            staffing and digital transformation services.
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">

          {clients.map((client) => (
            <motion.div
              key={client.name}
              whileHover={{
                y: -6,
                scale: 1.03,
              }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex items-center justify-center h-36"
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={160}
                height={80}
                className="object-contain w-full h-auto"
              />
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}