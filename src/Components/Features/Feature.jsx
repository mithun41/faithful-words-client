import { BookOpen, CheckCircle, Users, PenTool } from "lucide-react";

export default function Features() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section heading */}
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Why Choose <span className="text-green-600">Faithful Words</span>?
        </h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          A platform built to collect, approve, and share beautiful Islamic
          quotes that inspire, educate, and strengthen Imaan.
        </p>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-lg transition">
            <PenTool className="w-12 h-12 text-green-600 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Submit Quotes</h3>
            <p className="text-gray-600">
              Share your favorite Islamic sayings and inspire others.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-lg transition">
            <CheckCircle className="w-12 h-12 text-green-600 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Admin Approval</h3>
            <p className="text-gray-600">
              Every submission is reviewed to ensure authenticity.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-lg transition">
            <BookOpen className="w-12 h-12 text-green-600 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Explore Wisdom</h3>
            <p className="text-gray-600">
              Browse a collection of quotes rooted in Islamic values.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-lg transition">
            <Users className="w-12 h-12 text-green-600 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Community Driven</h3>
            <p className="text-gray-600">
              Join a growing community built around faith and knowledge.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
