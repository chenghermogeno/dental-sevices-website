import { Card, CardContent } from "@/components/ui/card"
import { Award, Clock, Users, Heart } from "lucide-react"

const stats = [
  { icon: Users, number: "5000+", label: "Happy Patients" },
  { icon: Clock, number: "25+", label: "Years Experience" },
  { icon: Award, number: "50+", label: "Awards Won" },
  { icon: Heart, number: "99%", label: "Satisfaction Rate" },
]

export default function About() {
  return (
    <section id="about" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">About DentalCare</h2>
            <p className="text-muted-foreground mb-6 text-pretty">
              For over 25 years, DentalCare has been providing exceptional dental services to our community. Our team of
              experienced professionals is committed to delivering personalized care in a comfortable, state-of-the-art
              facility.
            </p>
            <p className="text-muted-foreground mb-8 text-pretty">
              We believe that everyone deserves a healthy, beautiful smile. That's why we combine the latest dental
              technology with a gentle, patient-centered approach to ensure you receive the best possible care.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="bg-card border-border text-center p-4">
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-2">
                      <stat.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div className="text-2xl font-bold text-card-foreground">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <img src="/professional-dental-team-in-modern-clinic-with-fri.png" alt="Our dental team" className="rounded-lg shadow-lg w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
