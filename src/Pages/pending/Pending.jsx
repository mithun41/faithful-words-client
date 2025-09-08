// src/pages/AdminPendingQuotes.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const Pending = () => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPendingQuotes = async () => {
    try {
      const res = await axios.get(
        "https://faithful-words-server.vercel.app/quotes/pending"
      );
      setQuotes(res.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await axios.patch(
        `https://faithful-words-server.vercel.app/quotes/approve/${id}`
      );
      setQuotes((prev) => prev.filter((q) => q._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://faithful-words-server.vercel.app/quotes/${id}`
      );
      setQuotes((prev) => prev.filter((q) => q._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPendingQuotes();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-green-700 text-xl">Loading pending quotes...</p>
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-500">{error}</p>
      </div>
    );

  return (
    <div className="pt-20 max-w-4xl mx-auto px-4 min-h-[78vh]">
      <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">
        Pending Quotes
      </h2>

      {quotes.length === 0 && (
        <p className="text-center text-gray-600">No pending quotes.</p>
      )}

      <div className="grid gap-6">
        {quotes.map((q) => (
          <div
            key={q._id}
            className="bg-white p-6 rounded-lg shadow flex justify-between items-center"
          >
            <div>
              <p className="text-gray-800 text-lg mb-2">
                &quot;{q.quote}&quot;
              </p>
              <p className="text-green-700 font-semibold text-right">
                - {q.author || "Anonymous"}
              </p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => handleApprove(q._id)}
                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
              >
                Approve
              </button>
              <button
                onClick={() => handleDelete(q._id)}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pending;
