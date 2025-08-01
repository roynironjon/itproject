import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react"


function Footer() {
    return (
        <footer className="bg-gray-800 text-white">
            {/* Main footer content */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="text-[#1EAEDB] text-2xl font-bold">EUROPEAN IT</div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            European IT has been nurturing IT talent for over 15 years. With a strong emphasis on quality education,
                            we've empowered more than 80,000+ students.
                        </p>
                        <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 mt-1 text-[#1EAEDB]" />
                            <div className="text-sm text-gray-300">
                                <p>House# 25, Road# 34, Gulshan-2</p>
                                <p>Dhaka-1212, Bangladesh</p>
                            </div>
                        </div>
                    </div>

                    {/* Popular Courses */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-[#1EAEDB] border-b border-gray-600 pb-2">Popular Courses</h3>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    Web Design & Development
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    Graphic Design
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    Digital Marketing
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    Video Editing
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    UI/UX Design
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    Python Development
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Quick as */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-[#1EAEDB] border-b border-gray-600 pb-2">Quick as</h3>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    Success Stories
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    Freelancing
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    Job Fair
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    Seminar
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="text-gray-300 hover:text-[#1EAEDB] transition-colors text-sm flex items-center gap-2"
                                >
                                    <span className="w-1 h-1 bg-[#1EAEDB] rounded-full"></span>
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Social */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-[#1EAEDB] border-b border-gray-600 pb-2">Connect With Us</h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-[#1EAEDB]" />
                                <div className="text-sm text-gray-300">
                                    <p>+880 188 99 77 951</p>
                                    <p>+880 188 99 77 952</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-[#1EAEDB]" />
                                <span className="text-sm text-gray-300">help@europeanit-inst.com</span>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="pt-4">
                            <h4 className="text-sm font-semibold text-gray-300 mb-3">Follow Us</h4>
                            <div className="flex gap-3">
                                <a
                                    href="#"
                                    className="w-8 h-8 bg-[#1EAEDB] rounded-full flex items-center justify-center hover:bg-[#1EAEDB]/80 transition-colors"
                                >
                                    <Facebook className="w-4 h-4 text-white" />
                                </a>
                                <a
                                    href="#"
                                    className="w-8 h-8 bg-[#1EAEDB] rounded-full flex items-center justify-center hover:bg-[#1EAEDB]/80 transition-colors"
                                >
                                    <Twitter className="w-4 h-4 text-white" />
                                </a>
                                <a
                                    href="#"
                                    className="w-8 h-8 bg-[#1EAEDB] rounded-full flex items-center justify-center hover:bg-[#1EAEDB]/80 transition-colors"
                                >
                                    <Instagram className="w-4 h-4 text-white" />
                                </a>
                                <a
                                    href="#"
                                    className="w-8 h-8 bg-[#1EAEDB] rounded-full flex items-center justify-center hover:bg-[#1EAEDB]/80 transition-colors"
                                >
                                    <Linkedin className="w-4 h-4 text-white" />
                                </a>
                                <a
                                    href="#"
                                    className="w-8 h-8 bg-[#1EAEDB] rounded-full flex items-center justify-center hover:bg-[#1EAEDB]/80 transition-colors"
                                >
                                    <Youtube className="w-4 h-4 text-white" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Newsletter Subscription */}
                <div className="mt-12 pt-8 border-t border-gray-600">
                    <div className="max-w-md mx-auto text-center">
                        <h3 className="text-lg font-semibold text-[#1EAEDB] mb-2">Stay Updated</h3>
                        <p className="text-gray-300 text-sm mb-4">
                            Subscribe to our newsletter for latest updates and course announcements
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-[#1EAEDB] focus:ring-1 focus:ring-[#1EAEDB]"
                            />
                            <button className="px-6 py-2 bg-[#1EAEDB] text-white rounded-md hover:bg-[#1EAEDB]/80 transition-colors font-medium">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom copyright bar */}
            <div className="bg-gray-900 py-4">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                        <p>&copy; {new Date().getFullYear()} European IT Institute. All rights reserved.</p>
                        <div className="flex gap-6 mt-2 md:mt-0">
                            <a href="#" className="hover:text-[#1EAEDB] transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#" className="hover:text-[#1EAEDB] transition-colors">
                                Terms of Service
                            </a>
                            <a href="#" className="hover:text-[#1EAEDB] transition-colors">
                                Cookie Policy
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="mt-8 text-center">
                <div className="inline-flex items-center space-x-8 bg-black  rounded-2xl px-8 py-4 mb-4">
                    <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">A+</div>
                    <div className="text-xs text-gray-400">BBB Rating</div>
                    </div>
                    <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">ISO</div>
                    <div className="text-xs text-gray-400">Certified</div>
                    </div>
                    <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">GDPR</div>
                    <div className="text-xs text-gray-400">Compliant</div>
                    </div>
                    <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">24/7</div>
                    <div className="text-xs text-gray-400">Support</div>
                    </div>
                </div>
            </div>
            
        </footer>
    )
}

export default Footer;