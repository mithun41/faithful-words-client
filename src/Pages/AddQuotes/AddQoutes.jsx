// src/pages/AddQuote.jsx
import { useContext, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../authContext/AuthContext";

const AddQuote = () => {
  const { user } = useContext(AuthContext);
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!user) {
      setError("You must be logged in to add a quote.");
      return;
    }

    if (!quote.trim()) {
      setError("Quote text cannot be empty.");
      return;
    }

    setLoading(true);

    try {
      await axios.post("https://faithful-words-server.vercel.app/quotes", {
        quote,
        author,
        userId: user.uid,
        approved: false, // Admin must approve
      });

      setSuccess("Quote submitted successfully! Waiting for approval.");
      setQuote("");
      setAuthor("");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 pt-16">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold text-center text-green-700 mb-4">
          Add a New Quote
        </h2>

        {error && <p className="text-red-500 mb-3">{error}</p>}
        {success && <p className="text-green-600 mb-3">{success}</p>}

        <textarea
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder="Enter your quote"
          className="w-full px-3 py-2 mb-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          rows={4}
          required
        />

        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Author (optional)"
          className="w-full px-3 py-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Add Quote"}
        </button>
      </form>
    </div>
  );
};

export default AddQuote;
