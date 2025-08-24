'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

// Sample blog post data
const blogPosts = [
  {
    id: 1,
    title: 'The Future of AI in Agriculture',
    excerpt: 'How artificial intelligence is revolutionizing farming practices across Africa and creating new opportunities for smallholder farmers.',
    category: 'Innovation',
    date: 'June 15, 2023',
    author: 'John Doe',
    readTime: '5 min read',
    image: '/images/solution-1.svg'
  },
  {
    id: 2,
    title: 'Smart Irrigation Systems: A Game Changer for Water Conservation',
    excerpt: 'Discover how IoT-powered irrigation systems are helping farmers reduce water usage while improving crop yields.',
    category: 'Smart Farming Tips',
    date: 'May 28, 2023',
    author: 'Jane Smith',
    readTime: '4 min read',
    image: '/images/solution-2.svg'
  },
  {
    id: 3,
    title: 'Sustainable Farming Practices for the Modern African Farmer',
    excerpt: 'Learn about environmentally friendly farming techniques that can increase productivity while preserving natural resources.',
    category: 'Sustainability',
    date: 'May 10, 2023',
    author: 'Robert Johnson',
    readTime: '6 min read',
    image: '/images/solution-3.svg'
  },
  {
    id: 4,
    title: 'Shambatek Partners with East African Agricultural Ministry',
    excerpt: 'New partnership aims to bring smart farming technologies to over 10,000 smallholder farmers in the region.',
    category: 'News',
    date: 'April 22, 2023',
    author: 'Mary Adams',
    readTime: '3 min read',
    image: '/images/about-image.svg'
  },
  {
    id: 5,
    title: 'Mobile Advisory Services: Bringing Knowledge to Rural Farmers',
    excerpt: 'How mobile technology is bridging the information gap and empowering farmers in remote areas with vital agricultural knowledge.',
    category: 'Innovation',
    date: 'April 5, 2023',
    author: 'John Doe',
    readTime: '5 min read',
    image: '/images/solution-3.svg'
  },
  {
    id: 6,
    title: 'Climate-Smart Agriculture: Adapting to Changing Weather Patterns',
    excerpt: 'Strategies and technologies to help farmers adapt to climate change and mitigate its effects on crop production.',
    category: 'Sustainability',
    date: 'March 18, 2023',
    author: 'Jane Smith',
    readTime: '7 min read',
    image: '/images/solution-1.svg'
  }
];

// Available categories for filtering
const categories = ['All', 'Innovation', 'Smart Farming Tips', 'Sustainability', 'News'];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter posts based on active category and search query
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <Image
              src="/images/hero-bg.svg"
              alt="Shambatek Blog"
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Knowledge Center</h1>
            <p className="text-xl mb-8">
              Explore our latest articles, insights, and news about AgriTech innovations and sustainable farming practices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Search and Filter */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="md:w-1/3">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                />
              </div>
              
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full ${activeCategory === category ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} transition duration-300`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Blog Posts Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-lg overflow-hidden shadow-lg"
                >
                  <div className="relative h-48">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                    <div className="absolute top-4 left-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {post.category}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <span>{post.date}</span>
                      <span className="mx-2">•</span>
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">
                      <Link href={`/blog/${post.id}`} className="hover:text-green-600 transition duration-300">
                        {post.title}
                      </Link>
                    </h3>
                    
                    <p className="text-gray-700 mb-4">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-2">
                          <span className="text-green-600 font-bold text-sm">
                            {post.author.split(' ').map(name => name[0]).join('')}
                          </span>
                        </div>
                        <span className="text-sm font-medium">{post.author}</span>
                      </div>
                      
                      <Link href={`/blog/${post.id}`} className="text-green-600 font-medium hover:text-green-700 transition duration-300">
                        Read More
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold mb-4">No articles found</h3>
              <p className="text-gray-700">
                Try adjusting your search or filter to find what you're looking for.
              </p>
            </div>
          )}
          
          {/* Pagination */}
          {filteredPosts.length > 0 && (
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center space-x-2">
                <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50" disabled>
                  Previous
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                  1
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                  2
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                  3
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                  Next
                </button>
              </nav>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Subscribe to Our Newsletter</h2>
              <p className="text-xl mb-8 text-gray-700">
                Get the latest articles, news, and insights delivered directly to your inbox.
              </p>
              
              <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  required
                />
                <button
                  type="submit"
                  className="bg-green-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-green-700 transition duration-300"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-sm mt-4 text-gray-600">
                By subscribing, you agree to receive our newsletter and accept our privacy policy.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore by Category</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-gray-700">
              Dive deeper into specific topics and discover valuable insights in each category.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.filter(category => category !== 'All').map((category) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition duration-300 cursor-pointer"
                onClick={() => setActiveCategory(category)}
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {category === 'Innovation' && (
                    <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  )}
                  {category === 'Smart Farming Tips' && (
                    <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  )}
                  {category === 'Sustainability' && (
                    <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  )}
                  {category === 'News' && (
                    <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2">{category}</h3>
                <p className="text-gray-700">
                  {category === 'Innovation' && 'Explore the latest technological advancements in agriculture.'}
                  {category === 'Smart Farming Tips' && 'Practical advice to optimize your farming operations.'}
                  {category === 'Sustainability' && 'Learn about environmentally friendly farming practices.'}
                  {category === 'News' && 'Stay updated with the latest happenings in the AgriTech world.'}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}