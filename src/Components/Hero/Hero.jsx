import { Link } from "react-router";
import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-green-700 via-emerald-600 to-green-800 text-white pb-24 pt-32 overflow-hidden min-h-[80vh]">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.squarespace-cdn.com/content/v1/5d016c1ba9f2e7000120c08c/1560579210527-7LDCZH62S91OLOJIKAE9/AdobeStock_87517185.jpeg')] bg-cover bg-center"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left side text */}
        <div className="space-y-6 md:space-y-8 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-snug drop-shadow-lg">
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
          <p className="text-base sm:text-lg md:text-xl text-gray-100 max-w-md mx-auto md:mx-0 leading-relaxed">
            Discover, share, and get inspired by meaningful Islamic quotes.
            Together, let’s spread wisdom that enlightens hearts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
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
        <div className="flex justify-center mt-12 md:mt-0 relative">
          <div className="absolute -top-10 -right-10 w-56 sm:w-72 md:w-80 h-56 sm:h-72 md:h-80 bg-green-500 rounded-full blur-3xl opacity-30"></div>
          <img
            src="https://plus.unsplash.com/premium_photo-1677231559663-b9f6a7c33c77?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aXNsYW1pYyUyMGJvb2t8ZW58MHx8MHx8fDA%3D"
            alt="Islamic illustration"
            className="relative w-64 sm:w-80 md:w-96 h-auto rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
