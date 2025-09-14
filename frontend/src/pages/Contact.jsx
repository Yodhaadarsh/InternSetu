import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      alert("Message sent successfully!");
      setLoading(false);
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-white to-pink-50 py-20 px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10"
      >
        {/* Left: Contact Info */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Have questions or want to collaborate? Reach out to us—we’d love to hear from you.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="text-indigo-600" size={22} />
              <span className="text-gray-700">support@internsetu.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="text-pink-600" size={22} />
              <span className="text-gray-700">+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-green-600" size={22} />
              <span className="text-gray-700">Bangalore, India</span>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your Name"
              className="w-full rounded-lg border border-gray-200 py-2.5 px-4 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Your Email"
              className="w-full rounded-lg border border-gray-200 py-2.5 px-4 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
            />
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              className="w-full rounded-lg border border-gray-200 py-2.5 px-4 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Write your message..."
              className="w-full rounded-lg border border-gray-200 py-2.5 px-4 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
            ></textarea>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-gradient-to-r from-indigo-600 to-pink-500 py-3 text-white font-semibold text-sm shadow-md hover:scale-[1.01] transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
