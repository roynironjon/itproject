import { ArrowRight } from "lucide-react"
import CourseSlider from "./CourseSlider"
import herobanner from '../../assets/images/herobanner.jpg';

const PopularCourses = () => {
  const courses = [
    {
      id: 1,
      title: "Full Stack Web Development",
      instructor: "John Smith",
      rating: 4.8,
      students: 2500,
      duration: "12 weeks",
      price: "$299",
      originalPrice: "$499",
      image: herobanner,
      level: "Beginner to Advanced",
      badge: "Best Seller",
    },
    {
      id: 2,
      title: "Data Science & Machine Learning",
      instructor: "Sarah Johnson",
      rating: 4.9,
      students: 1800,
      duration: "16 weeks",
      price: "$399",
      originalPrice: "$599",
      image: herobanner,
      level: "Intermediate",
      badge: "Hot",
    },
    {
      id: 3,
      title: "Mobile App Development",
      instructor: "Mike Chen",
      rating: 4.7,
      students: 2100,
      duration: "10 weeks",
      price: "$249",
      originalPrice: "$399",
      image: herobanner,
      level: "Beginner",
      badge: "New",
    },
    {
      id: 4,
      title: "Cloud Computing & DevOps",
      instructor: "Alex Rodriguez",
      rating: 4.8,
      students: 1600,
      duration: "14 weeks",
      price: "$349",
      originalPrice: "$549",
      image: herobanner,
      level: "Advanced",
      badge: "Popular",
    },
    {
      id: 5,
      title: "Cybersecurity Fundamentals",
      instructor: "Emma Wilson",
      rating: 4.6,
      students: 1400,
      duration: "8 weeks",
      price: "$199",
      originalPrice: "$299",
      image: herobanner,
      level: "Beginner",
      badge: "Trending",
    },
    {
      id: 6,
      title: "UI/UX Design Mastery",
      instructor: "David Park",
      rating: 4.9,
      students: 2200,
      duration: "12 weeks",
      price: "$279",
      originalPrice: "$449",
      image: herobanner,
      level: "Intermediate",
      badge: "Featured",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Popular Courses</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most loved courses that have helped thousands of students launch successful careers in
            technology
          </p>
        </div>

        <CourseSlider courses={courses} />

        <div className="text-center mt-12">
          <button className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105">
            View All Courses
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default PopularCourses
