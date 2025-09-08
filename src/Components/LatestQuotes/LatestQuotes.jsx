// src/components/LatestQuotes.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function LatestQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        const res = await axios.get(
          "https://faithful-words-server.vercel.app/quotes"
        );
        setQuotes(res.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchQuotes();
  }, []);

  if (loading) {
    return (
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-green-700 text-xl">Loading latest quotes...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-red-500 text-xl">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Latest <span className="text-green-600">Quotes</span>
        </h2>
        <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
          Discover the newest inspirational Islamic quotes submitted by our
          community.
        </p>

        {/* Quotes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {quotes.length === 0 && (
            <p className="col-span-full text-gray-600">
              No quotes available yet.
            </p>
          )}

          {quotes.slice(0, 8).map((quote) => (
            <div
              key={quote._id}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <p className="text-gray-800 italic mb-4">"{quote.quote}"</p>
              <p className="text-gray-500 font-semibold text-right">
                - {quote.author || "Anonymous"}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Card */}
        <div className="bg-green-600 text-white p-12 rounded-3xl shadow-xl relative overflow-hidden">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Have a Quote to Share?
          </h3>
          <p className="text-lg mb-6">
            Submit your favorite Islamic quote and inspire our community of
            learners and believers.
          </p>
          <button
            onClick={() => navigate("/add-quote")}
            className="px-8 py-3 bg-white text-green-700 font-semibold rounded-2xl shadow hover:bg-gray-100 transition"
          >
            Share a Quote
          </button>
        </div>
      </div>
    </section>
  );
}
