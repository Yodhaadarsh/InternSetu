import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Users, Building2, Briefcase, Award } from "lucide-react";

// Home Page for InternSetu
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold text-gray-800"
        >
          Welcome to <span className="text-indigo-600">InternSetu</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
        >
          Your bridge to internships that transform your career. Join thousands of students, explore opportunities, and grow with industry experts.
        </motion.p>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 px-6 md:px-20 pb-20">
        {[
          { icon: Users, label: "Interns Joined", value: 10000 },
          { icon: Building2, label: "Companies", value: 500 },
          { icon: Briefcase, label: "Open Positions", value: 1000 },
          { icon: Award, label: "Avg Stipend (₹)", value: 5000 },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            className="flex flex-col items-center bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
          >
            <stat.icon className="text-indigo-600 mb-3" size={36} />
            <h3 className="text-3xl font-bold text-gray-800">
              <CountUp end={stat.value} duration={2} separator="," />
              {stat.label === "Avg Stipend (₹)" ? "+" : ""}
            </h3>
            <p className="text-gray-600 mt-1 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </section>

      {/* Info Section */}
      <section className="px-6 md:px-20 pb-20 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-gray-800 mb-6"
        >
          Why Choose InternSetu?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-600 max-w-2xl mx-auto text-lg"
        >
          We provide internship opportunities across industries with expert mentorship, flexible modes (remote & on-site), valuable certifications, and real-world projects.
        </motion.p>
      </section>
    </div>
  );
}
