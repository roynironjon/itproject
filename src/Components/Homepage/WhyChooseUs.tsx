import { Award, Users, Clock, Headphones, Globe, TrendingUp } from "lucide-react"

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Award className="h-8 w-8" />,
      title: "Industry Certified",
      description: "Get certificates recognized by top tech companies worldwide",
      color: "bg-gradient-to-br from-yellow-400 to-orange-500",
      bgColor: "bg-yellow-50",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Expert Instructors",
      description: "Learn from industry professionals with years of real-world experience",
      color: "bg-gradient-to-br from-blue-400 to-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Flexible Learning",
      description: "Study at your own pace with lifetime access to course materials",
      color: "bg-gradient-to-br from-green-400 to-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: "24/7 Support",
      description: "Get help whenever you need it with our dedicated support team",
      color: "bg-gradient-to-br from-purple-400 to-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Community",
      description: "Connect with learners and professionals from around the world",
      color: "bg-gradient-to-br from-pink-400 to-pink-600",
      bgColor: "bg-pink-50",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Career Growth",
      description: "95% of our graduates get hired within 6 months of completion",
      color: "bg-gradient-to-br from-indigo-400 to-indigo-600",
      bgColor: "bg-indigo-50",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose European IT?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing the best learning experience with world-class resources and support
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.bgColor} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group animate-fade-in-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`inline-flex p-4 rounded-xl ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">50,000+</div>
              <div className="text-gray-600">Happy Students</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600">Job Placement</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">100+</div>
              <div className="text-gray-600">Expert Instructors</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-600">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
