import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Smile, Shield, Sparkles, Heart, Zap, Baby } from "lucide-react"

const services = [
  {
    icon: Smile,
    title: "General Dentistry",
    description: "Complete oral care for every smile with cleanings, exams, and more.",
  },
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    description: "Enhance your smile's beauty with whitening, veneers, and more.",
  },
  {
    icon: Baby,
    title: "Pediatric Dentistry",
    description: "Gentle and fun dental care for kids to grow healthy, happy smiles.",
  },
  {
    icon: Heart,
    title: "Restorative Dentistry",
    description: "Repair and restore your teeth for lasting comfort and function.",
  },
  {
    icon: Shield,
    title: "Preventive Care",
    description: "Proactive treatments to maintain optimal oral health and prevent issues.",
  },
  {
    icon: Zap,
    title: "Emergency Dentistry",
    description: "Immediate care for urgent dental issues and pain relief.",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-blue-500 font-medium mb-4">Our Services</p>
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">Complete Care for Every Smile</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto text-pretty">
            From routine cleanings to advanced restorations, we provide personalized dental solutions for patients of
            all ages.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-blue-500 transition-colors duration-300">
                  <service.icon className="h-8 w-8 text-blue-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <CardTitle className="text-xl font-bold text-navy-900 mb-3">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center pt-0">
                <CardDescription className="text-gray-600 leading-relaxed">{service.description}</CardDescription>
                <div className="mt-6">
                  <button className="w-10 h-10 border-2 border-gray-300 rounded-full flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-colors duration-300">
                    <span className="text-xl font-light">+</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
