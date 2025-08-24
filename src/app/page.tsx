'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <Image
              src="/images/hero-bg.svg"
              alt="Smart Farming"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Smart Farming. <span className="text-green-400">Real Growth.</span>
            </h1>
            <p className="text-xl mb-8">
              Revolutionizing agriculture with cutting-edge technology for sustainable farming solutions across Africa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/solutions"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-md flex items-center justify-center transition-colors"
              >
                Our Solutions <FaArrowRight className="ml-2" />
              </Link>
              <Link 
                href="/contact"
                className="border border-white hover:bg-white hover:text-green-800 text-white px-8 py-3 rounded-md flex items-center justify-center transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Shambatek</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-700 mb-6">
                At Shambatek, we're on a mission to transform agriculture across Africa through innovative technology solutions that empower farmers, increase productivity, and promote sustainable practices.
              </p>
              <Link 
                href="/about"
                className="text-green-600 hover:text-green-800 font-medium flex items-center"
              >
                Learn More <FaArrowRight className="ml-2" />
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-80 rounded-lg overflow-hidden"
            >
              <Image
                src="/images/about-image.svg"
                alt="Shambatek Mission"
                fill
                style={{ objectFit: 'cover' }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solutions Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Solutions</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-gray-700">
              Discover our innovative AgriTech solutions designed to revolutionize farming practices and boost productivity.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Solution Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="relative h-48">
                <Image
                  src="/images/solution-1.svg"
                  alt="AI-Powered Farming"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">AI-Powered Farming</h3>
                <p className="text-gray-700 mb-4">
                  Leverage artificial intelligence to optimize crop management, predict yields, and identify potential issues before they affect your harvest.
                </p>
                <Link 
                  href="/solutions"
                  className="text-green-600 hover:text-green-800 font-medium flex items-center"
                >
                  Learn More <FaArrowRight className="ml-2" />
                </Link>
              </div>
            </motion.div>
            
            {/* Solution Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="relative h-48">
                <Image
                  src="/images/solution-2.svg"
                  alt="IoT Solutions"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">IoT Solutions</h3>
                <p className="text-gray-700 mb-4">
                  Connect your farm with smart sensors and devices that monitor soil conditions, water usage, and environmental factors in real-time.
                </p>
                <Link 
                  href="/solutions"
                  className="text-green-600 hover:text-green-800 font-medium flex items-center"
                >
                  Learn More <FaArrowRight className="ml-2" />
                </Link>
              </div>
            </motion.div>
            
            {/* Solution Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="relative h-48">
                <Image
                  src="/images/solution-3.svg"
                  alt="Digital Advisory"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">Digital Advisory</h3>
                <p className="text-gray-700 mb-4">
                  Access personalized farming advice, market insights, and best practices through our mobile platform, connecting you with agricultural experts.
                </p>
                <Link 
                  href="/solutions"
                  className="text-green-600 hover:text-green-800 font-medium flex items-center"
                >
                  Learn More <FaArrowRight className="ml-2" />
                </Link>
              </div>
            </motion.div>
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href="/solutions"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-md inline-flex items-center justify-center transition-colors"
            >
              View All Solutions <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Preview */}
      <section className="py-20 bg-green-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Impact</h2>
            <div className="w-24 h-1 bg-green-400 mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto">
              See how Shambatek is transforming agriculture and improving lives across Africa.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Stat 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl font-bold mb-2">10K+</div>
              <div className="text-green-300 font-medium">Farmers Reached</div>
            </motion.div>
            
            {/* Stat 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl font-bold mb-2">50K+</div>
              <div className="text-green-300 font-medium">Acres Covered</div>
            </motion.div>
            
            {/* Stat 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl font-bold mb-2">30%</div>
              <div className="text-green-300 font-medium">Yield Increase</div>
            </motion.div>
            
            {/* Stat 4 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl font-bold mb-2">5</div>
              <div className="text-green-300 font-medium">SDGs Aligned</div>
            </motion.div>
          </div>
          
          <div className="text-center mt-12">
            <Link 
              href="/impact"
              className="border border-white hover:bg-white hover:text-green-800 text-white px-8 py-3 rounded-md inline-flex items-center justify-center transition-colors"
            >
              Learn More About Our Impact <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-green-600 rounded-lg p-8 md:p-12 text-white text-center max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Farm?</h2>
            <p className="text-xl mb-8">
              Join thousands of farmers who are already benefiting from Shambatek's innovative AgriTech solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact"
                className="bg-white text-green-600 hover:bg-green-100 px-8 py-3 rounded-md flex items-center justify-center transition-colors"
              >
                Contact Us <FaArrowRight className="ml-2" />
              </Link>
              <Link 
                href="/solutions"
                className="border border-white hover:bg-green-700 text-white px-8 py-3 rounded-md flex items-center justify-center transition-colors"
              >
                Explore Solutions
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
