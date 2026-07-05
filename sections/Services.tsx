"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Integration Solutions",
    icon: "🔗",
    description:
      "Connect systems, applications and business processes seamlessly.",
    details: [
      "API Integration",
      "CRM Integration",
      "ERP Integration",
      "Process Automation",
    ],
  },
  {
    title: "Mobile Applications",
    icon: "📱",
    description:
      "Modern Android, iOS and cross-platform mobile solutions.",
    details: [
      "Android Apps",
      "iOS Apps",
      "Flutter Apps",
      "Cross Platform",
    ],
  },
  {
    title: "Content Management",
    icon: "📝",
    description:
      "Enterprise content and digital experience solutions.",
    details: [
      "CMS Platforms",
      "Website Management",
      "Publishing",
      "Digital Experience",
    ],
  },
  {
    title: "Offshore Staffing",
    icon: "👥",
    description:
      "Dedicated technology professionals and scalable teams.",
    details: [
      "US IT Recruiters",
      "Developers",
      "QA Engineers",
      "Project Managers",
    ],
  },
  {
    title: "ERP Solutions",
    icon: "⚙️",
    description:
      "Enterprise resource planning implementation and support.",
    details: [
      "SAP",
      "Oracle",
      "Microsoft Dynamics",
      "ERP Consulting",
    ],
  },
  {
    title: "CRM Solutions",
    icon: "🤝",
    description:
      "Customer relationship management and sales automation.",
    details: [
      "Salesforce",
      "HubSpot",
      "Zoho CRM",
      "Microsoft CRM",
    ],
  },
  {
    title: "Analytics",
    icon: "📊",
    description:
      "Business intelligence and reporting solutions.",
    details: [
      "Power BI",
      "Dashboards",
      "Reporting",
      "Data Insights",
    ],
  },
  {
    title: "Quality Assurance",
    icon: "🎯",
    description:
      "Testing, validation and quality engineering services.",
    details: [
      "Manual Testing",
      "Automation Testing",
      "Performance Testing",
      "QA Consulting",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-slate-50 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="text-red-600 font-semibold tracking-wide">
            OUR SERVICES
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4 text-slate-900">
            Solutions & Services
            <br />
            For Every Business Stage
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto text-lg">
            Delivering technology, talent and innovation that helps
            organizations modernize operations, accelerate growth
            and build competitive advantage.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service) => (
            <motion.div
              key={service.title}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              transition={{
                duration: 0.25,
              }}
              className="
                group
                bg-white
                p-8
                rounded-3xl
                shadow-md
                border
                border-gray-100
                hover:shadow-2xl
                transition-all
                duration-300
                overflow-hidden
              "
            >

              <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center text-2xl mb-5">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              {/* Hidden Content */}

              <div
                className="
                  max-h-0
                  opacity-0
                  overflow-hidden
                  group-hover:max-h-64
                  group-hover:opacity-100
                  transition-all
                  duration-500
                "
              >
                <ul className="mt-5 space-y-2">

                  {service.details.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <span className="text-red-600 font-bold">
                        ✓
                      </span>

                      {item}
                    </li>
                  ))}

                </ul>

                <button
                  className="
                    mt-6
                    text-red-600
                    font-semibold
                    hover:text-red-700
                    transition
                  "
                >
                  Learn More →
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}