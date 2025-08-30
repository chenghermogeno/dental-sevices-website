"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "How often should I visit the dentist?",
      answer:
        "We recommend visiting the dentist every 6 months for routine cleanings and checkups. However, some patients may need more frequent visits based on their oral health needs.",
    },
    {
      question: "What should I do in a dental emergency?",
      answer:
        "For dental emergencies, contact our office immediately. We offer emergency appointments and can provide guidance over the phone. For severe trauma, visit the nearest emergency room first.",
    },
    {
      question: "Do you offer services for kids?",
      answer:
        "Yes! We provide comprehensive pediatric dental care in a fun, comfortable environment. Our team is specially trained to work with children and help them develop good oral health habits.",
    },
    {
      question: "What are my options for replacing missing teeth?",
      answer:
        "We offer several options including dental implants, bridges, and dentures. During your consultation, we'll discuss which option is best for your specific situation and budget.",
    },
    {
      question: "Is teeth whitening safe?",
      answer:
        "Professional teeth whitening performed by our dental team is safe and effective. We use proven methods that protect your enamel while achieving excellent results.",
    },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Content */}
          <div>
            <p className="text-blue-500 font-medium mb-4">Everything You Need to Know</p>
            <h2 className="text-4xl font-bold text-navy-900 mb-6 leading-tight">Frequently Asked Questions</h2>
          </div>

          {/* Right FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-800">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
