"use client";

import Link from "next/link";
import Image from "next/image";
import { FiInstagram, FiTwitter, FiLinkedin } from "react-icons/fi";

export function Footer() {
  return (
    <footer className="bg-[#123700] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        <div className="grid md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <Image
              src="/images/logo2.png"
              alt="5/12 Creatives"
              width={160}
              height={40}
              className="object-contain"
            />
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-gray-200">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-gray-300 ">
              <li className="hover:text-gray-100 transition cursor-pointer"><Link href="/">Home</Link></li>
              <li className="hover:text-gray-100 transition cursor-pointer"><Link href="/about">About</Link></li>
              <li className="hover:text-gray-100 transition cursor-pointer"><Link href="/services">Services</Link></li>
              <li className="hover:text-gray-100 transition cursor-pointer"><Link href="/portfolio">Portfolio</Link></li>
              <li className="hover:text-gray-100 transition cursor-pointer"><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-gray-200">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Brand Identity</li>
              <li>Social Media</li>
              <li>Content Creation</li>
              <li>Paid Ads</li>
              <li>Web Design</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-gray-200">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Lagos, Nigeria</li>
              <li>5.12creativeagency@zohomail.com</li>
              <li>+234 701 999 2501</li>
            </ul>

            {/* Socials */}
            <div className="flex gap-4 mt-4 text-lg">
              <a href="#" className="hover:text-[#8C2F2F] transition cursor-pointer">
                <FiInstagram />
              </a>
              <a href="#" className="hover:text-[#8C2F2F] transition cursor-pointer">
                <FiTwitter />
              </a>
              <a href="#" className="hover:text-[#8C2F2F] transition cursor-pointer">
                <FiLinkedin />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} 5/12 Creatives. All rights reserved.
        </div>

      </div>
    </footer>
  );
}