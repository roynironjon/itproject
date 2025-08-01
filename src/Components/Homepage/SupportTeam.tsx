import { MessageCircle, Phone, Mail, Clock } from "lucide-react"

const SupportTeam = () => {
  const teamMembers = [
    {
      name: "Sarah Wilson",
      role: "Lead Support Specialist",
      image: "/placeholder.svg?height=200&width=200&text=Sarah+W",
      specialties: ["Technical Issues", "Course Guidance"],
    },
    {
      name: "Michael Brown",
      role: "Career Counselor",
      image: "/placeholder.svg?height=200&width=200&text=Michael+B",
      specialties: ["Career Planning", "Job Placement"],
    },
    {
      name: "Emily Davis",
      role: "Academic Advisor",
      image: "/placeholder.svg?height=200&width=200&text=Emily+D",
      specialties: ["Learning Path", "Academic Support"],
    },
    {
      name: "James Miller",
      role: "Technical Support",
      image: "/placeholder.svg?height=200&width=200&text=James+M",
      specialties: ["Platform Issues", "Technical Help"],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-cyan-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Support Team</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet our dedicated support team who are here to help you succeed every step of your learning journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 text-center transform hover:scale-105 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={member.image || "/placeholder.svg"}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-blue-100"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-blue-600 font-semibold mb-4">{member.role}</p>
              <div className="space-y-1">
                {member.specialties.map((specialty, i) => (
                  <span
                    key={i}
                    className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mr-1 mb-1"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Get Support When You Need It</h3>
            <p className="text-gray-600 text-lg">Multiple ways to reach us for any questions or assistance</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <MessageCircle className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Live Chat</h4>
              <p className="text-gray-600 text-sm mb-4">Instant support via chat</p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Start Chat
              </button>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <Phone className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Phone Support</h4>
              <p className="text-gray-600 text-sm mb-4">Call us directly</p>
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                Call Now
              </button>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <Mail className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Email Support</h4>
              <p className="text-gray-600 text-sm mb-4">Send us an email</p>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                Send Email
              </button>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
              <Clock className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">24/7 Available</h4>
              <p className="text-gray-600 text-sm mb-4">Round the clock support</p>
              <div className="bg-orange-600 text-white px-4 py-2 rounded-lg">Always Open</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SupportTeam
