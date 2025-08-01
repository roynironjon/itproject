import { Cpu, Database, Shield, Cloud, Smartphone, Palette } from "lucide-react"

const IndustrialCourses = () => {
  const courses = [
    {
      icon: <Cpu className="h-8 w-8" />,
      title: "Artificial Intelligence & ML",
      description: "Master AI algorithms, neural networks, and machine learning techniques",
      duration: "20 weeks",
      level: "Advanced",
      students: 1200,
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Big Data Analytics",
      description: "Learn to process and analyze massive datasets with modern tools",
      duration: "16 weeks",
      level: "Intermediate",
      students: 980,
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Ethical Hacking",
      description: "Become a cybersecurity expert with hands-on penetration testing",
      duration: "14 weeks",
      level: "Advanced",
      students: 850,
      color: "from-red-500 to-orange-500",
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "AWS Cloud Architecture",
      description: "Design and deploy scalable cloud solutions on Amazon Web Services",
      duration: "12 weeks",
      level: "Intermediate",
      students: 1500,
      color: "from-green-500 to-teal-500",
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "React Native Development",
      description: "Build cross-platform mobile apps with React Native",
      duration: "10 weeks",
      level: "Intermediate",
      students: 1100,
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Advanced UI/UX Design",
      description: "Create stunning user experiences with modern design principles",
      duration: "8 weeks",
      level: "Beginner",
      students: 1300,
      color: "from-pink-500 to-rose-500",
    },
  ]

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">4th Industrial Revolution Courses</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Prepare for the future with cutting-edge courses in emerging technologies that are shaping the digital
            landscape
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 p-8 hover:scale-105 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>

              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${course.color} text-white mb-6`}>
                {course.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                {course.title}
              </h3>

              <p className="text-gray-300 mb-6 leading-relaxed">{course.description}</p>

              <div className="flex items-center justify-between mb-6 text-sm text-gray-400">
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                  {course.duration}
                </span>
                <span className="bg-gray-700 px-3 py-1 rounded-full">{course.level}</span>
                <span>{course.students} students</span>
              </div>

              <button
                className={`w-full py-3 rounded-xl bg-gradient-to-r ${course.color} text-white font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:-translate-y-1`}
              >
                Enroll Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default IndustrialCourses
