'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

// Counter animation component
const AnimatedCounter = ({ value, label, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = parseInt(value.toString().replace(/,/g, ''));
    const incrementTime = Math.floor(duration / end);
    const timer = setInterval(() => {
      start += 1;
      const progress = Math.min(start, end);
      setCount(progress);
      if (progress === end) {
        clearInterval(timer);
      }
    }, incrementTime);
    
    return () => clearInterval(timer);
  }, [value, duration]);
  
  // Format the count with commas
  const formattedCount = count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">{formattedCount}+</div>
      <div className="text-gray-700">{label}</div>
    </div>
  );
};

export default function ImpactPage() {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <Image
              src="/images/hero-bg.svg"
              alt="Shambatek Impact"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
            <div className="absolute inset-0 bg-black bg-opacity-60"></div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Impact</h1>
            <p className="text-xl mb-8">
              Discover how Shambatek is transforming agriculture and improving lives across Africa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Impact in Numbers</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-gray-700">
              Since our founding, we've been committed to creating measurable, positive change in agriculture across Africa.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <AnimatedCounter value="25000" label="Farmers Reached" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <AnimatedCounter value="75000" label="Acres Covered" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <AnimatedCounter value="35" label="% Average Yield Increase" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <AnimatedCounter value="5" label="Countries" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SDG Alignment Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Aligned with UN Sustainable Development Goals</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-gray-700">
              Our work directly contributes to several of the United Nations Sustainable Development Goals.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* SDG 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-red-500 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-xl font-bold">No Poverty</h3>
              </div>
              <p className="text-gray-700">
                By increasing agricultural productivity and connecting farmers to markets, we help increase incomes and reduce poverty in rural communities.
              </p>
            </motion.div>
            
            {/* SDG 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-yellow-500 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-xl font-bold">Zero Hunger</h3>
              </div>
              <p className="text-gray-700">
                Our solutions help increase food production and reduce post-harvest losses, contributing to food security and improved nutrition.
              </p>
            </motion.div>
            
            {/* SDG 8 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-red-700 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">8</span>
                </div>
                <h3 className="text-xl font-bold">Decent Work and Economic Growth</h3>
              </div>
              <p className="text-gray-700">
                We create new economic opportunities in agriculture and related sectors, promoting sustainable economic growth and decent work.
              </p>
            </motion.div>
            
            {/* SDG 9 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-orange-500 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">9</span>
                </div>
                <h3 className="text-xl font-bold">Industry, Innovation and Infrastructure</h3>
              </div>
              <p className="text-gray-700">
                Our AgriTech solutions foster innovation and help build resilient agricultural infrastructure in rural areas.
              </p>
            </motion.div>
            
            {/* SDG 12 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-amber-700 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">12</span>
                </div>
                <h3 className="text-xl font-bold">Responsible Consumption and Production</h3>
              </div>
              <p className="text-gray-700">
                We promote sustainable farming practices that reduce waste and make efficient use of natural resources.
              </p>
            </motion.div>
            
            {/* SDG 13 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">13</span>
                </div>
                <h3 className="text-xl font-bold">Climate Action</h3>
              </div>
              <p className="text-gray-700">
                Our solutions help farmers adapt to climate change and implement practices that reduce greenhouse gas emissions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-gray-700">
              Real stories from farmers and communities who have transformed their agricultural practices with Shambatek.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Story 1 */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white text-xl font-bold">
                    M
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Maria Nkosi</h3>
                  <p className="text-gray-600">Small-scale Farmer, Tanzania</p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                "Before Shambatek, I struggled to predict the best planting times and often lost crops to unexpected weather changes. With their IoT sensors and mobile advisory service, I now receive timely alerts and recommendations. My maize yield has increased by 40% in just one season!"
              </p>
              <div className="flex items-center">
                <div className="text-yellow-500 flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* Story 2 */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white text-xl font-bold">
                    J
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">James Ochieng</h3>
                  <p className="text-gray-600">Medium-scale Farmer, Kenya</p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                "Shambatek's AI-powered analytics transformed my farm management. I can now make data-driven decisions about crop rotation, pest control, and resource allocation. My farm efficiency has improved by 30%, and I've reduced water usage by 25% while maintaining higher yields."
              </p>
              <div className="flex items-center">
                <div className="text-yellow-500 flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* Story 3 */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white text-xl font-bold">
                    A
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Amina Diallo</h3>
                  <p className="text-gray-600">Cooperative Leader, Senegal</p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                "Our cooperative of 200 women farmers has been using Shambatek's digital advisory platform for two years. The market price information and direct buyer connections have eliminated middlemen, increasing our profits by 45%. The training modules have also helped us implement sustainable practices."
              </p>
              <div className="flex items-center">
                <div className="text-yellow-500 flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* Story 4 */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white text-xl font-bold">
                    T
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Thomas Muleba</h3>
                  <p className="text-gray-600">Agricultural Officer, Zambia</p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                "As a government agricultural officer, I've seen firsthand how Shambatek's solutions have transformed farming in our region. Their data analytics platform has helped us better allocate resources and support farmers. Crop yields in our district have increased by an average of 28% since implementation."
              </p>
              <div className="flex items-center">
                <div className="text-yellow-500 flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Reach Across Africa</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-gray-700">
              Shambatek's solutions are currently deployed in 5 countries across East and West Africa, with plans for further expansion.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-96 bg-white rounded-lg shadow-lg overflow-hidden"
          >
            {/* Placeholder for an actual map component */}
            <div className="absolute inset-0 bg-green-50 flex items-center justify-center">
              <div className="text-center">
                <p className="text-xl font-bold text-green-700 mb-4">Interactive Map Coming Soon</p>
                <p className="text-gray-700">Our solutions are currently active in:</p>
                <ul className="mt-4 space-y-2 text-left max-w-xs mx-auto">
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Kenya</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Tanzania</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Uganda</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Senegal</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="h-5 w-5 text-green-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Zambia</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Annual Report Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-green-700 rounded-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2 p-12 text-white">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-3xl font-bold mb-6">Annual Impact Report</h2>
                  <p className="text-xl mb-8">
                    Download our comprehensive report detailing our impact, challenges, and future plans.
                  </p>
                  <button className="px-6 py-3 bg-white text-green-700 font-bold rounded-lg hover:bg-gray-100 transition duration-300">
                    Download Report
                  </button>
                </motion.div>
              </div>
              <div className="md:w-1/2 bg-green-800 p-12 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-32 h-40 bg-white mx-auto mb-4 rounded shadow-lg flex items-center justify-center">
                    <span className="text-green-700 font-bold">2023 Report</span>
                  </div>
                  <p className="text-white text-sm">PDF Format, 4.2 MB</p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}