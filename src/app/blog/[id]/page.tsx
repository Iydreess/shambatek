'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { FaCalendarAlt, FaClock, FaUser, FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

// Sample blog post data - in a real app, this would come from a CMS or API
const blogPosts = [
  {
    id: '1',
    title: 'The Future of AI in Agriculture',
    content: `
      <p>Artificial Intelligence (AI) is revolutionizing agriculture across Africa, offering unprecedented opportunities for smallholder farmers to increase productivity, reduce costs, and make more informed decisions.</p>
      
      <h2>How AI is Transforming African Agriculture</h2>
      
      <p>In recent years, the agricultural sector in Africa has witnessed a significant transformation due to the integration of AI technologies. These innovations are addressing some of the most pressing challenges faced by farmers, including unpredictable weather patterns, pest infestations, and limited access to agricultural expertise.</p>
      
      <p>Shambatek's AI-powered analytics platform exemplifies this transformation. By analyzing data from various sources, including satellite imagery, weather forecasts, and soil sensors, our platform provides actionable insights that help farmers make better decisions about planting, irrigation, and harvesting.</p>
      
      <h2>Key Applications of AI in Agriculture</h2>
      
      <ul>
        <li><strong>Predictive Analytics:</strong> AI algorithms can predict crop yields, disease outbreaks, and optimal harvesting times based on historical data and current conditions.</li>
        <li><strong>Pest and Disease Detection:</strong> Computer vision technology can identify signs of pests or diseases in crops at an early stage, allowing for timely intervention.</li>
        <li><strong>Precision Farming:</strong> AI-powered tools enable precise application of water, fertilizers, and pesticides, reducing waste and environmental impact.</li>
        <li><strong>Market Intelligence:</strong> AI can analyze market trends and demand patterns, helping farmers decide what crops to grow and when to sell them for maximum profit.</li>
      </ul>
      
      <h2>Success Stories from the Field</h2>
      
      <p>In Eastern Kenya, a group of smallholder maize farmers using Shambatek's AI advisory services reported a 30% increase in yield and a 20% reduction in input costs during the last growing season. By following AI-generated recommendations for planting dates and fertilizer application, these farmers were able to optimize their resources and improve their harvests despite challenging weather conditions.</p>
      
      <p>Similarly, in Rwanda, coffee farmers utilizing our pest detection system were able to identify and address coffee berry disease before it spread, saving an estimated 40% of their crop that would have otherwise been lost.</p>
      
      <h2>Challenges and Opportunities</h2>
      
      <p>Despite its potential, the adoption of AI in African agriculture faces several challenges, including limited internet connectivity in rural areas, the cost of technology implementation, and the need for digital literacy among farmers.</p>
      
      <p>However, these challenges also present opportunities for innovation. Shambatek is addressing these issues through offline-capable mobile applications, affordable subscription models, and user-friendly interfaces designed specifically for farmers with varying levels of technical expertise.</p>
      
      <h2>The Road Ahead</h2>
      
      <p>As AI technology continues to evolve and become more accessible, its impact on agriculture will only grow. We envision a future where every farmer in Africa has access to AI-powered tools that can help them increase productivity, adapt to climate change, and improve their livelihoods.</p>
      
      <p>At Shambatek, we are committed to making this vision a reality by continuing to develop innovative, farmer-centric AI solutions that address the unique challenges and opportunities of African agriculture.</p>
    `,
    category: 'Innovation',
    date: 'June 15, 2023',
    author: 'John Doe',
    authorTitle: 'Agricultural AI Specialist',
    readTime: '5 min read',
    image: '/images/solution-1.svg',
    relatedPosts: [2, 5, 6]
  },
  {
    id: '2',
    title: 'Smart Irrigation Systems: A Game Changer for Water Conservation',
    content: `<p>Discover how IoT-powered irrigation systems are helping farmers reduce water usage while improving crop yields.</p>`,
    category: 'Smart Farming Tips',
    date: 'May 28, 2023',
    author: 'Jane Smith',
    authorTitle: 'IoT Solutions Engineer',
    readTime: '4 min read',
    image: '/images/solution-2.svg',
    relatedPosts: [1, 3, 5]
  },
  {
    id: '3',
    title: 'Sustainable Farming Practices for the Modern African Farmer',
    content: `<p>Learn about environmentally friendly farming techniques that can increase productivity while preserving natural resources.</p>`,
    category: 'Sustainability',
    date: 'May 10, 2023',
    author: 'Robert Johnson',
    authorTitle: 'Sustainable Agriculture Consultant',
    readTime: '6 min read',
    image: '/images/solution-3.svg',
    relatedPosts: [2, 6]
  },
  {
    id: '4',
    title: 'Shambatek Partners with East African Agricultural Ministry',
    content: `<p>New partnership aims to bring smart farming technologies to over 10,000 smallholder farmers in the region.</p>`,
    category: 'News',
    date: 'April 22, 2023',
    author: 'Mary Adams',
    authorTitle: 'Communications Director',
    readTime: '3 min read',
    image: '/images/about-image.svg',
    relatedPosts: [1, 5]
  },
  {
    id: '5',
    title: 'Mobile Advisory Services: Bringing Knowledge to Rural Farmers',
    content: `<p>How mobile technology is bridging the information gap and empowering farmers in remote areas with vital agricultural knowledge.</p>`,
    category: 'Innovation',
    date: 'April 5, 2023',
    author: 'John Doe',
    authorTitle: 'Mobile Solutions Architect',
    readTime: '5 min read',
    image: '/images/solution-3.svg',
    relatedPosts: [1, 2, 4]
  },
  {
    id: '6',
    title: 'Climate-Smart Agriculture: Adapting to Changing Weather Patterns',
    content: `<p>Strategies and technologies to help farmers adapt to climate change and mitigate its effects on crop production.</p>`,
    category: 'Sustainability',
    date: 'March 18, 2023',
    author: 'Jane Smith',
    authorTitle: 'Climate Adaptation Specialist',
    readTime: '7 min read',
    image: '/images/solution-1.svg',
    relatedPosts: [1, 3]
  }
];

export default function BlogPostPage() {
  const params = useParams();
  const postId = params.id as string;
  
  // Find the current post
  const post = blogPosts.find(post => post.id === postId);
  
  // If post not found, show error
  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-6">Article Not Found</h1>
        <p className="mb-8">The article you're looking for doesn't exist or has been removed.</p>
        <Link href="/blog" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition duration-300">
          Back to Blog
        </Link>
      </div>
    );
  }
  
  // Find related posts
  const relatedPostsData = post.relatedPosts
    .map(id => blogPosts.find(p => p.id === id.toString()))
    .filter(Boolean);

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <Image
              src={post.image}
              alt={post.title}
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
            className="max-w-4xl text-white"
          >
            <span className="inline-block bg-green-600 text-white text-sm font-bold px-4 py-1 rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">{post.title}</h1>
            
            <div className="flex flex-wrap items-center text-sm gap-4 md:gap-6">
              <div className="flex items-center">
                <FaUser className="mr-2" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center">
                <FaCalendarAlt className="mr-2" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center">
                <FaClock className="mr-2" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-2/3"
            >
              <div className="prose prose-lg max-w-none">
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              </div>
              
              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h4 className="font-bold mb-4">Tags:</h4>
                <div className="flex flex-wrap gap-2">
                  {['AgriTech', 'Innovation', post.category, 'Farming', 'Africa'].map((tag) => (
                    <span 
                      key={tag} 
                      className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm hover:bg-gray-200 cursor-pointer transition duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Share */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="font-bold mb-4">Share this article:</h4>
                <div className="flex gap-3">
                  <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition duration-300">
                    <FaFacebookF />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-blue-400 text-white flex items-center justify-center hover:bg-blue-500 transition duration-300">
                    <FaTwitter />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-blue-700 text-white flex items-center justify-center hover:bg-blue-800 transition duration-300">
                    <FaLinkedinIn />
                  </button>
                </div>
              </div>
              
              {/* Author Bio */}
              <div className="mt-12 p-8 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-green-600 font-bold text-xl">
                      {post.author.split(' ').map(name => name[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl">{post.author}</h4>
                    <p className="text-gray-600">{post.authorTitle}</p>
                  </div>
                </div>
                <p className="text-gray-700">
                  An experienced professional in the AgriTech sector with a passion for leveraging technology to solve agricultural challenges across Africa. Specializes in developing innovative solutions that empower farmers and promote sustainable farming practices.
                </p>
              </div>
            </motion.div>
            
            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:w-1/3"
            >
              {/* Search */}
              <div className="mb-8 p-6 bg-gray-50 rounded-xl">
                <h4 className="font-bold text-xl mb-4">Search</h4>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  />
                  <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-green-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Categories */}
              <div className="mb-8 p-6 bg-gray-50 rounded-xl">
                <h4 className="font-bold text-xl mb-4">Categories</h4>
                <ul className="space-y-3">
                  {['Innovation', 'Smart Farming Tips', 'Sustainability', 'News'].map((category) => (
                    <li key={category}>
                      <Link 
                        href={`/blog?category=${category}`} 
                        className="flex items-center justify-between text-gray-700 hover:text-green-600 transition duration-300"
                      >
                        <span>{category}</span>
                        <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
                          {blogPosts.filter(post => post.category === category).length}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Related Posts */}
              <div className="p-6 bg-gray-50 rounded-xl">
                <h4 className="font-bold text-xl mb-4">Related Articles</h4>
                <div className="space-y-4">
                  {relatedPostsData.map((relatedPost) => (
                    <Link 
                      key={relatedPost.id} 
                      href={`/blog/${relatedPost.id}`}
                      className="flex gap-3 group"
                    >
                      <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden">
                        <Image
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          fill
                          style={{ objectFit: 'cover' }}
                        />
                      </div>
                      <div>
                        <h5 className="font-medium group-hover:text-green-600 transition duration-300">
                          {relatedPost.title}
                        </h5>
                        <p className="text-sm text-gray-500">{relatedPost.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to Learn More About Our Solutions?</h2>
              <p className="text-xl mb-8 text-gray-700">
                Discover how Shambatek's AgriTech solutions can transform your farming operations.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/solutions" 
                  className="bg-green-600 text-white font-bold px-8 py-3 rounded-lg hover:bg-green-700 transition duration-300"
                >
                  Explore Solutions
                </Link>
                <Link 
                  href="/contact" 
                  className="bg-white text-green-600 font-bold px-8 py-3 rounded-lg border border-green-600 hover:bg-green-50 transition duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}