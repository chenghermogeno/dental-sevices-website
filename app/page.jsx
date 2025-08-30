import Header from "@/components/header"
import Hero from "@/components/hero"
import Services from "@/components/services"
import About from "@/components/about"
import Appointment from "@/components/appointment"
import Footer from "@/components/footer"
import WhyChoose from "@/components/why-choose"
import FAQ from "@/components/faq"
import AboutEnhanced from "@/components/about-enhanced"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <About />
      <WhyChoose />
      <AboutEnhanced />
      <FAQ />
      <Appointment />
      <Footer />
    </main>
  )
}
