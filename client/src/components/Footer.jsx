import React from 'react';

const Footer = () => {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-500 bg-white border-t border-gray-200">
      
      {/* Main Footer Content */}
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-300/30 pb-8">
        
        {/* Left Section - UPDATED */}
        <div className="md:max-w-xs">
          
          {/* Logo and Brand Name - ADDED */}
          <a href="#" className="flex items-center gap-2 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
            <span className="text-2xl font-bold text-gray-800">Quick.ai</span>
          </a>

          {/* Description Text - UPDATED */}
          <p className="mt-4 text-sm leading-relaxed">
            Experience the power of AI with Quick.ai. Transform your content creation with our suite of premium AI tools. Write articles, generate images, and enhance your workflow.
          </p>
        </div>

        {/* Right Section - Kept as is, matches the design */}
        <div className="flex-1 flex flex-col sm:flex-row items-start md:justify-end gap-10 lg:gap-20">
          
          {/* Company Links */}
          <div>
            <h2 className="font-semibold mb-5 text-gray-800">Company</h2>
            <ul className="text-sm space-y-3 list-none p-0 m-0">
              <li><a href="#" className="hover:text-indigo-600 transition">Home</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition">About us</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition">Contact us</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition">Privacy policy</a></li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-5">
              Subscribe to our newsletter
            </h2>
            <div className="text-sm space-y-3">
              <p>
                The latest news, articles, and resources, sent to your inbox
                weekly.
              </p>
              <form className="flex flex-col sm:flex-row items-start sm:items-center gap-2 pt-2">
                <input
                  className="border border-gray-300 placeholder-gray-500 focus:ring-2 ring-indigo-600 outline-none w-full sm:w-auto flex-1 h-10 rounded-md px-3"
                  type="email"
                  placeholder="Enter your email"
                  required
                />
                <button
                  type="submit"
                  className="bg-indigo-600 w-full sm:w-auto h-10 px-6 text-white rounded-md hover:bg-indigo-700 transition"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Line - UPDATED */}
      <p className="pt-6 pb-6 text-center text-sm text-gray-600">
        Copyright 2025 &copy; Quick.ai. All Right Reserved.
      </p>
    </footer>
  );
};

export default Footer;