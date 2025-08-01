import { Play } from "lucide-react"
import herobanner from '../../assets/images/herobanner.jpg';
const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="relative container mx-auto  py-20">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                From Learning To <span className="text-yellow-400">Earning</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold">Start Your IT Journey Today</h2>
              <p className="text-xl text-blue-100 max-w-lg">
                Transform your career with industry-leading courses designed by experts. Join thousands of successful
                graduates.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-all transform hover:scale-105">
                Start Learning Now
              </button>
              <button className="flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center bg-black dark:bg-gray-800 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5">
                <div className="text-3xl font-bold">50K+</div>
                <div className="text-blue-200">Students</div>
              </div>
              <div className="text-center bg-black dark:bg-gray-800 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5">
                <div className="text-3xl font-bold">95%</div>
                <div className="text-blue-200">Success Rate</div>
              </div>
              <div className="text-center bg-black dark:bg-gray-800 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5">
                <div className="text-3xl font-bold">100+</div>
                <div className="text-blue-200">Courses</div>
              </div>
            </div>
          </div>

          <div 
            className="relative animate-fade-in-right bg-cover bg-center rounded-2xl shadow-2xl overflow-hidden"
  style={{ backgroundImage: `url(${herobanner})` }}
  >
            <div className="relative z-10">
              {/* <img
                src="/placeholder.svg?height=500&width=600&text=Hero+Image"
                alt="Learning Platform"
                className="rounded-2xl shadow-2xl"
              /> */}
            </div>
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-64 h-64 bg-purple-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
          </div>
        </div>

        {/* <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-70">
          <img
            src="../../assets/images/graphic-art-institute-150x150.webp"
            alt="Partner"
            className="h-12 mx-auto filter brightness-0 invert"
          />
          <img
            src="/placeholder.svg?height=60&width=120&text=Partner+2"
            alt="Partner"
            className="h-12 mx-auto filter brightness-0 invert"
          />
          <img
            src="/placeholder.svg?height=60&width=120&text=Partner+3"
            alt="Partner"
            className="h-12 mx-auto filter brightness-0 invert"
          />
          <img
            src="/placeholder.svg?height=60&width=120&text=Partner+4"
            alt="Partner"
            className="h-12 mx-auto filter brightness-0 invert"
          />
        </div> */}
      </div>
    </section>
  )
}

export default Hero
