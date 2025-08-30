"use client"

import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Phone, Clock, Mail } from "lucide-react"

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Transforming Smiles With Precision And Gentle Touch",
      subtitle: "Welcome to Dentia",
      description:
        "At Dentia, we believe that a healthy smile is the foundation of confidence. Our team of experienced dental professionals is committed to providing you with the highest quality care in a comfortable and welcoming environment.",
      image: "/modern-dental-office-with-comfortable-patient-chai.png",
      imageAlt: "Professional dental care",
      primaryButton: "Book Appointment",
    },
    {
      title: "Special Offers & Promotions",
      subtitle: "Limited Time Offers",
      description:
        "Take advantage of our current promotions including free consultations for new patients, teeth whitening packages, and family dental plans. Quality care at affordable prices.",
      image: "/dental-promotion-special-offers-discount.png",
      imageAlt: "Dental promotions and special offers",
      primaryButton: "View All Offers",
    },
    {
      title: "Gentle Care for Little Smiles",
      subtitle: "Pediatric Dentistry",
      description:
        "Our pediatric dental specialists create a fun, comfortable environment for children. From first visits to preventive care, we make dental health enjoyable for kids of all ages.",
      image: "/children-kids-dental-care-colorful-friendly-pediat.png",
      imageAlt: "Kids dental care",
      primaryButton: "Book Kids Appointment",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const currentSlideData = slides[currentSlide]

  return (
    <section id="home" className="bg-primary text-primary-foreground py-20 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-accent text-sm mb-4 font-medium">{currentSlideData.subtitle}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance leading-tight">
              {currentSlideData.title}
            </h1>
            <p className="text-lg text-white/80 mb-8 text-pretty leading-relaxed">{currentSlideData.description}</p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                {currentSlideData.primaryButton}
              </Button>
            </div>

            <div className="flex items-center gap-2 text-white/80">
              <span className="text-sm">Google Rating</span>
              <div className="flex items-center gap-1">
                <span className="text-yellow-400 text-lg">★★★★★</span>
                <span className="text-sm font-medium">5.0</span>
              </div>
              <span className="text-sm">Based on 236 Reviews</span>
            </div>
          </div>

          <div className="relative">
            <img
              src={currentSlideData.image || "/placeholder.svg"}
              alt={currentSlideData.imageAlt}
              className="rounded-lg w-full transition-opacity duration-500"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Phone className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1">Need Dental Services?</h3>
              <p className="text-white/80 text-sm">Call +1 718 999 3939</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Clock className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1">Opening Hours</h3>
              <p className="text-white/80 text-sm">Monday - Friday: 9:00 - 18:00</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Mail className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1">Email Us</h3>
              <p className="text-white/80 text-sm">hello@yourdomain.com</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-12">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-accent" : "bg-white/30"}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
