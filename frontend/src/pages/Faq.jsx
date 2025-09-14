import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

// FAQ Page for InternSetu

const faqs = [
  {
    question: "What is InternSetu?",
    answer:
      "InternSetu is a platform that connects students and freshers with top internships across industries, offering both remote and on-site opportunities.",
  },
  {
    question: "How long are the internships?",
    answer: "Internship durations vary from 1 to 6 months, depending on the program and company.",
  },
  {
    question: "Are the internships paid?",
    answer:
      "Yes, most internships offer a stipend. The average stipend on InternSetu is ₹5000+.",
  },
  {
    question: "Do I get a certificate after completion?",
    answer:
      "Yes, every intern receives an official certificate after successfully completing the internship.",
  },
  {
    question: "Who are the mentors?",
    answer:
      "InternSetu provides guidance from experienced mentors, including Ankit and other industry professionals.",
  },
  {
    question: "How many positions are open?",
    answer:
      "Currently, we have 1000+ internship positions open across different domains.",
  },
  {
    question: "How can I apply?",
    answer:
      "You can apply by visiting the Apply page, filling in your details, uploading your resume, and submitting your application.",
  },
  {
    question: "Can I save my application as a draft?",
    answer:
      "Yes! InternSetu allows you to save your application as a draft and continue later before final submission.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen w-[600px] flex items-center justify-center bg-gradient-to-br  p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
      >
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">Frequently Asked Questions</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex items-center justify-between w-full p-4 text-left text-gray-800 font-medium focus:outline-none"
              >
                {faq.question}
                <ChevronDown
                  className={`transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 text-sm text-gray-600">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}