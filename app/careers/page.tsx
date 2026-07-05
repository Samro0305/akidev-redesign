import { jobs } from "@/data/jobs";

export default function CareersPage() {
  return (
    <main>

      {/* HERO */}

      <section className="bg-slate-900 text-white py-28">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="text-red-400 font-semibold tracking-wide">
            CAREERS AT AKIDEV
          </span>

          <h1 className="text-5xl lg:text-6xl font-bold mt-6 leading-tight">
            Build Your Future
            <br />
            With Akidev
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-slate-300 text-lg">
            Join a growing team delivering enterprise technology
            solutions, staffing services and digital transformation
            initiatives for clients across industries.
          </p>

        </div>

      </section>

      {/* WHY JOIN */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <span className="text-red-600 font-semibold">
              WHY JOIN US
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold mt-4">
              Grow With Akidev
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-100">
              <h3 className="font-bold text-xl mb-4">
                Career Growth
              </h3>

              <p className="text-gray-600">
                Work on real-world projects and accelerate
                your professional development.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-100">
              <h3 className="font-bold text-xl mb-4">
                Learning Culture
              </h3>

              <p className="text-gray-600">
                Continuous learning, mentorship and
                skill development opportunities.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-100">
              <h3 className="font-bold text-xl mb-4">
                Global Exposure
              </h3>

              <p className="text-gray-600">
                Collaborate with teams and clients
                across multiple regions.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* OPEN POSITIONS */}

      <section className="bg-slate-50 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <span className="text-red-600 font-semibold">
              OPEN POSITIONS
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold mt-4">
              Current Openings
            </h2>

            <p className="text-gray-600 mt-4">
              Explore opportunities to become part of our team.
            </p>

          </div>

          <div className="space-y-6">

            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
              >
                <div>
                  <h3 className="text-2xl font-bold">
                    {job.title}
                  </h3>

                  <p className="text-gray-600 mt-3">
                    {job.location} • {job.type} • {job.experience}
                  </p>
                </div>

                <button className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition">
                  Apply Now
                </button>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* RESUME CTA */}

      <section className="py-24">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-4xl lg:text-5xl font-bold">
            Don't See The Right Role?
          </h2>

          <p className="text-gray-600 mt-6 text-lg">
            We're always looking for talented individuals.
            Submit your resume and we'll reach out when
            a suitable opportunity becomes available.
          </p>

          <button className="mt-10 bg-red-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-red-700 transition">
            Submit Resume
          </button>

        </div>

      </section>

    </main>
  );
}