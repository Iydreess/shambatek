'use client';

import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-green-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Shambatek</h3>
            <p className="mb-4">
              Smart, sustainable, and tech-driven farming solutions for Africa's agricultural future.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-green-400 transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-green-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-green-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-green-400 transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/impact" className="hover:text-green-400 transition-colors">
                  Impact
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-green-400 transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-xl font-bold mb-4">Our Solutions</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/solutions" className="hover:text-green-400 transition-colors">
                  AI-Powered Farming
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-green-400 transition-colors">
                  IoT Solutions
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-green-400 transition-colors">
                  Smart Irrigation
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-green-400 transition-colors">
                  Digital Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Information</h3>
            <p className="mb-2">123 AgriTech Street</p>
            <p className="mb-2">Nairobi, Kenya</p>
            <p className="mb-2">Email: info@shambatek.com</p>
            <p>Phone: +254 123 456 789</p>
          </div>
        </div>

        <div className="border-t border-green-800 mt-8 pt-8 text-center">
          <p>&copy; {currentYear} Shambatek. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;