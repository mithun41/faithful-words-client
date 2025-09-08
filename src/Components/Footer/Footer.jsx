import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-green-700 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <Link to="/" className="text-2xl font-bold hover:text-green-300">
            Islamic Quotes
          </Link>
        </div>

        <div className="flex space-x-6 mb-4 md:mb-0">
          <Link to="/" className="hover:text-green-300">
            Home
          </Link>
          <Link to="/quotes" className="hover:text-green-300">
            Quotes
          </Link>
          <Link to="/add-quote" className="hover:text-green-300">
            Add Quote
          </Link>
        </div>
        <div className="text-sm text-green-200">
          &copy; {new Date().getFullYear()} Islamic Quotes. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
