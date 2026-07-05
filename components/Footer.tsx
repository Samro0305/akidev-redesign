"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h3 className="text-3xl font-bold text-red-500">
              AKIDEV
            </h3>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Delivering enterprise technology solutions,
              mobile applications, digital transformation
              and offshore staffing services.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">
              Services
            </h4>

            <ul className="space-y-3 text-gray-400">
              <li>Integration Solutions</li>
              <li>Mobile Applications</li>
              <li>Content Management</li>
              <li>Offshore Staffing</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-lg mb-4">
              Company
            </h4>

            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/about">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/careers">
                  Careers
                </Link>
              </li>

              <li>
                <Link href="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">
              Contact
            </h4>

            <ul className="space-y-3 text-gray-400">
              <li>Coimbatore, India</li>
              <li>info@akidev.com</li>
              <li>www.akidev.com</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-700 mt-12 pt-6 text-center text-gray-500">
          © 2026 AKIDEV. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}