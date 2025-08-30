export default function WhyChoose() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-blue-500 font-medium mb-4">Why Choose Our Dental Care</p>
            <h2 className="text-4xl font-bold text-navy-900 mb-6 leading-tight">
              Exceptional Service With a Personal Touch
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Choosing the right dental provider matters. We combine expert care, advanced technology, and a warm
              atmosphere to ensure every visit is comfortable, efficient, and tailored to your unique needs.
            </p>

            <div className="border-t border-gray-200 pt-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-3">Experienced Dental</h3>
                  <p className="text-gray-600">Skilled care backed by years of trusted dental experience.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-3">Advanced Technology</h3>
                  <p className="text-gray-600">Modern tools ensure accurate and efficient treatments.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-3">Personalized Treatment</h3>
                  <p className="text-gray-600">Custom care plans made to fit your smile and lifestyle.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-3">Family-Friendly</h3>
                  <p className="text-gray-600">Welcoming space for kids, teens, adults, and seniors.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mslBvhFweuCoVB1128PX70Q8vipNSV.png"
                alt="Happy patient during dental treatment"
                className="w-full h-48 object-cover rounded-lg"
              />
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mslBvhFweuCoVB1128PX70Q8vipNSV.png"
                alt="Dental team with patient"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            <div className="pt-8">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mslBvhFweuCoVB1128PX70Q8vipNSV.png"
                alt="Modern dental office"
                className="w-full h-80 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
