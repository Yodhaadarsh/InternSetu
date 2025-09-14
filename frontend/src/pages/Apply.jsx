import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, User, Book } from "lucide-react";
import axios from "axios";

export default function ApplyPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    institution: "",
    motivation: "",
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3000/apply", form, {
        headers: { "Content-Type": "application/json" },
      });

      alert(res.data.message || `Application submitted successfully for ${form.name}!`);
    } catch (error) {
      console.error(error);
      alert("Error submitting application");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = () => {
    localStorage.setItem("internsetu-application", JSON.stringify(form));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen w-[800px] flex items-center justify-center bg-gradient-to-br p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
      >
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Internship Application
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-300 focus:outline-none text-sm"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-300 focus:outline-none text-sm"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="+91 9876543210"
                className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-300 focus:outline-none text-sm"
              />
            </div>
          </div>

          {/* Institution */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Institution / Organisation</label>
            <div className="relative">
              <Book className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                name="institution"
                value={form.institution}
                onChange={handleChange}
                required
                placeholder="ABC University"
                className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-300 focus:outline-none text-sm"
              />
            </div>
          </div>

          {/* Motivation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Why do you want this internship?</label>
            <textarea
              name="motivation"
              value={form.motivation}
              onChange={handleChange}
              required
              placeholder="Write your motivation here..."
              rows="4"
              className="w-full rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-300 focus:outline-none text-sm p-3"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="w-1/2 rounded-lg border border-gray-300 py-2.5 text-gray-700 font-medium text-sm hover:bg-gray-50 transition"
            >
              Save Draft
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-1/2 rounded-lg bg-gradient-to-r from-indigo-600 to-pink-500 py-2.5 text-white font-semibold text-sm shadow-md hover:scale-[1.01] transition"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </div>

          {saved && <p className="text-sm text-green-600 text-center">Draft saved successfully!</p>}
        </form>
      </motion.div>
    </div>
  );
}
