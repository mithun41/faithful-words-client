// src/pages/Quotes.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

const Quotes = () => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-green-700 text-xl animate-pulse">
          Loading quotes...
        </p>
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-500 text-xl">{error}</p>
      </div>
    );

  return (
    <div className="min-h-[90vh] pt-24 max-w-7xl mx-auto px-4">
      <h2 className="text-7xl font-bold text-green-700 mb-12 text-center">
        Islamic Quotes
      </h2>

      {quotes.length === 0 && (
        <p className="text-center text-gray-500 text-lg">
          No quotes available yet.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {quotes.slice(0, 8).map((q) => (
          <div
            key={q._id}
            className="bg-white border-l-4 border-green-500 p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 duration-300 flex flex-col justify-between"
          >
            <div className="flex items-start text-green-600 mb-4">
              <FaQuoteLeft className="text-2xl mr-2" />
              <p className="text-gray-800 text-lg leading-relaxed">{q.quote}</p>
              <FaQuoteRight className="text-2xl ml-2" />
            </div>
            <p className="text-green-700 font-semibold text-right mt-4">
              - {q.author || "Anonymous"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Quotes;
