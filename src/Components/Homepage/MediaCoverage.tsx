import { ExternalLink, Play } from "lucide-react"

const MediaCoverage = () => {
  const mediaItems = [
    {
      type: "video",
      title: "European IT Featured on Tech Today",
      description: "Our CEO discusses the future of tech education",
      thumbnail: "/placeholder.svg?height=200&width=300&text=Tech+Today+Interview",
      source: "Tech Today TV",
      date: "March 2024",
    },
    {
      type: "article",
      title: "Best Online Learning Platforms 2024",
      description: "European IT ranked #1 in comprehensive tech education",
      thumbnail: "/placeholder.svg?height=200&width=300&text=Best+Platforms+2024",
      source: "Education Weekly",
      date: "February 2024",
    },
    {
      type: "video",
      title: "Success Stories: From Zero to Hero",
      description: "Documentary featuring our graduate success stories",
      thumbnail: "/placeholder.svg?height=200&width=300&text=Success+Documentary",
      source: "Learning Channel",
      date: "January 2024",
    },
    {
      type: "article",
      title: "Innovation in Online Education",
      description: "How European IT is revolutionizing tech education",
      thumbnail: "/placeholder.svg?height=200&width=300&text=Innovation+Article",
      source: "Tech Innovation Magazine",
      date: "December 2023",
    },
  ]

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Media Coverage</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See what the media is saying about European IT and our impact on the tech education industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {mediaItems.map((item, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.thumbnail || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-all duration-300">
                    <div className="bg-white bg-opacity-90 rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                      <Play className="h-8 w-8 text-gray-900" />
                    </div>
                  </div>
                )}
                <div className="absolute top-4 left-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      item.type === "video" ? "bg-red-500 text-white" : "bg-blue-500 text-white"
                    }`}
                  >
                    {item.type === "video" ? "Video" : "Article"}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-blue-400 font-semibold">{item.source}</span>
                  <span className="text-gray-400 text-sm">{item.date}</span>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-gray-300 mb-4 leading-relaxed">{item.description}</p>

                <button className="inline-flex items-center text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-300">
                  {item.type === "video" ? "Watch Now" : "Read Article"}
                  <ExternalLink className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">50+</div>
              <div className="text-gray-300">Media Features</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">15+</div>
              <div className="text-gray-300">TV Interviews</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">100+</div>
              <div className="text-gray-300">Press Articles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">25+</div>
              <div className="text-gray-300">Awards Won</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MediaCoverage
