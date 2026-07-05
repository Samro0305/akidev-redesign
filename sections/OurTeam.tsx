"use client";

import Image from "next/image";

const team = [
  {
    name: "Rachna Jawa",
    role: "CEO & Founder",
    image: "/images/team1.png",
  },
  {
    name: "Shalesh Jawa",
    role: "Co-Founder",
    image: "/images/team2.png",
  },
  {
    name: "Ram Gopalan",
    role: "Advisor",
    image: "/images/team3.png",
  },
  {
    name: "Venkatesh Nagarajan",
    role: "Advisor",
    image: "/images/team4.png",
  },
];

export default function OurTeam() {
  return (
    <section className="bg-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="text-red-600 font-semibold">
            OUR TEAM
          </span>

          <h2 className="text-5xl font-bold mt-4 text-slate-900">
            Meet The Leadership Team
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Experienced professionals helping organizations
            achieve growth through technology, innovation
            and strategic execution.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100"
            >
              <div className="relative h-80">

                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />

              </div>

              <div className="p-6 text-center">

                <h3 className="text-xl font-bold">
                  {member.name}
                </h3>

                <p className="text-red-600 mt-2">
                  {member.role}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}