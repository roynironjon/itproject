import { Star, Quote } from "lucide-react"

const StudentFeedback = () => {
  const feedbacks = [
    {
      name: "Jennifer Martinez",
      course: "Full Stack Development",
      rating: 5,
      feedback:
        "The curriculum is incredibly comprehensive and up-to-date. The instructors are not just teachers but mentors who genuinely care about your success. The hands-on projects gave me real-world experience that I use every day in my new job.",
      image: "/placeholder.svg?height=80&width=80&text=Jennifer",
      company: "Tech Startup",
    },
    {
      name: "Robert Anderson",
      course: "Data Science",
      rating: 5,
      feedback:
        "I was amazed by the quality of instruction and the depth of knowledge shared. The live projects and collaborative environment made learning enjoyable and effective. I highly recommend European IT to anyone serious about their tech career.",
      image: "/placeholder.svg?height=80&width=80&text=Robert",
      company: "Fortune 500",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Student Feedback</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real feedback from real students who have experienced our transformative learning journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {feedbacks.map((feedback, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl p-8 relative transform hover:scale-105 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <Quote className="absolute top-6 right-6 h-12 w-12 text-blue-100" />

              <div className="flex items-center mb-6">
                <img
                  src={feedback.image || "/placeholder.svg"}
                  alt={feedback.name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-blue-100 mr-4"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{feedback.name}</h3>
                  <p className="text-blue-600 font-semibold">{feedback.course}</p>
                  <p className="text-sm text-gray-500">{feedback.company}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                {[...Array(feedback.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed italic">"{feedback.feedback}"</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-white rounded-full px-8 py-4 shadow-lg">
            <div className="flex items-center mr-6">
              <Star className="h-6 w-6 text-yellow-400 fill-current mr-2" />
              <span className="text-2xl font-bold text-gray-900">4.9</span>
              <span className="text-gray-600 ml-2">Average Rating</span>
            </div>
            <div className="border-l border-gray-200 pl-6">
              <span className="text-2xl font-bold text-blue-600">10,000+</span>
              <span className="text-gray-600 ml-2">Reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StudentFeedback
