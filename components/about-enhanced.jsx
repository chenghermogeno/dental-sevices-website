import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AboutEnhanced() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Images */}
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VyyBWEJQDgvNsuXmre3MfLHolmWr7b.png"
              alt="Happy patient with dental team"
              className="w-full h-64 object-cover rounded-lg"
            />
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VyyBWEJQDgvNsuXmre3MfLHolmWr7b.png"
              alt="Professional dental consultation"
              className="w-full h-64 object-cover rounded-lg mt-8"
            />
          </div>

          {/* Right Content */}
          <div>
            <p className="text-blue-500 font-medium mb-4">About Us</p>
            <h2 className="text-4xl font-bold text-navy-900 mb-6 leading-tight">
              Professionals and Personalized Dental Excellence
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We offer high-quality dental care tailored for the whole family. From routine checkups to advanced
              treatments, our compassionate team ensures your smile stays healthy and confident.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span className="text-gray-700">Personalized Treatment Plans</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span className="text-gray-700">State-of-the-Art Technology</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span className="text-gray-700">Gentle Care for Kids and Adults</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span className="text-gray-700">Flexible Appointment Scheduling</span>
              </div>
            </div>

            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg">Book Appointment</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
