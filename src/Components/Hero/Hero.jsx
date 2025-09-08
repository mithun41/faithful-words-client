import { Link, Navigate } from "react-router";
import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-green-700 via-emerald-600 to-green-800 text-white pb-24 pt-32 overflow-hidden h-[80vh]">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.squarespace-cdn.com/content/v1/5d016c1ba9f2e7000120c08c/1560579210527-7LDCZH62S91OLOJIKAE9/AdobeStock_87517185.jpeg')]"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left side text */}
        <div className="space-y-8">
          <h1 className="text-3xl md:text-3xl font-extrabold leading-tight drop-shadow-lg">
            <Typewriter
              words={[
                "Discover Timeless Islamic Quotes",
                "Share a Quote, Inspire a Soul",
                "Spreading Light Through Words",
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-md leading-relaxed">
            Discover, share, and get inspired by meaningful Islamic quotes.
            Together, let’s spread wisdom that enlightens hearts.
          </p>
          <div className="flex gap-4">
            <Link
              to="/add-quote"
              className="px-6 py-3 bg-white text-green-700 font-semibold rounded-2xl shadow-lg hover:bg-gray-100 transition"
            >
              Share a Quote
            </Link>
            <Link
              to="/quotes"
              className="px-6 py-3 border border-white text-white font-semibold rounded-2xl hover:bg-white hover:text-green-700 transition"
            >
              Explore Quotes
            </Link>
          </div>
        </div>

        {/* Right side image */}
        <div className="flex justify-center relative">
          <div className="absolute -top-10 -right-10 w-72 h-72 bg-green-500 rounded-full blur-3xl opacity-30"></div>
          <img
            src="https://plus.unsplash.com/premium_photo-1677231559663-b9f6a7c33c77?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aXNsYW1pYyUyMGJvb2t8ZW58MHx8MHx8fDA%3D"
            alt="Islamic illustration"
            className="relative w-[380px] h-auto rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
