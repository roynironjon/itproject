import React from "react";
import { useState } from "react"
import { ChevronDown, Phone, Mail, Menu, X } from "lucide-react"

function Header() {
    const [isAllCourseOpen, setIsAllCourseOpen] = useState(false)
    const [isPopularCoursesOpen, setIsPopularCoursesOpen] = useState(false)
    const [isSuccessStoriesOpen, setIsSuccessStoriesOpen] = useState(false)
    const [isMediaOpen, setIsMediaOpen] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const developmentCourses = [
        { name: "Web Design", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "Web Design & Development", tag: "ADVANCE", tagColor: "bg-red-500" },
        { name: "WordPress Theme Customization", tag: "ADVANCE", tagColor: "bg-red-500" },
        { name: "Node Js", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "Frontend Development with React Js", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "Laravel Framework", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "App Development", tag: "ADVANCE", tagColor: "bg-red-500" },
        { name: "App Development with Flutter", tag: "ADVANCE", tagColor: "bg-red-500" },
        { name: "Kids Programming" },
        { name: "PHP OOP & MySQL", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "CodeIgniter Framework", tag: "ADVANCE", tagColor: "bg-red-500" },
    ]

    const designCourses = [
        { name: "Graphic Design" },
        { name: "3D Animation", tag: "NEW", tagColor: "bg-blue-500" },
        { name: "Video Editing Motion & Graphics", tag: "ADVANCE", tagColor: "bg-red-500" },
        { name: "UI/UX Design" },
        { name: "Video Editing", tag: "POPULAR", tagColor: "bg-green-500" },
    ]

    const networkingCourses = [
        { name: "Networking", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "MTCNA" },
        { name: "CCNA", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "RHCSA/RHCE", tag: "ADVANCE", tagColor: "bg-red-500" },
        { name: "AWS Solutions Architect Associate (SAA-C02)", tag: "ADVANCE", tagColor: "bg-red-500" },
    ]

    const industrialCourses = [
        { name: "Python Development with Django", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "Data Analytics & Machine Learning with Python", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "Blockchain", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "Cloud Computing", tag: "NEW", tagColor: "bg-blue-500" },
        { name: "IoT - Internet of Things", tag: "NEW", tagColor: "bg-blue-500" },
        { name: "Cyber Security", tag: "ADVANCE", tagColor: "bg-red-500" },
    ]

    const marketingCourses = [
        { name: "Digital Marketing", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "SEO", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "Basic Computer", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "Communicative English", tag: "POPULAR", tagColor: "bg-green-500" },
    ]

    const bundlesCourses = [{ name: "MERN Stack Development" }, { name: "Modern Software Development with Python" }]

    const industrialAttachment = [{ name: "Industrial Course Program", tag: "POPULAR", tagColor: "bg-green-500" }]

    const onlineOfflineCourses = [
        { name: "Web Design & Development", tag: "ADVANCE", tagColor: "bg-red-500" },
        { name: "Graphic Design", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "Digital Marketing", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "UI/UX Design" },
        { name: "Video Editing", tag: "POPULAR", tagColor: "bg-green-500" },
        { name: "Basic Computer", tag: "POPULAR", tagColor: "bg-green-500" },
    ]

    return (
        <header className="w-full">
            {/* Top Bar */}
            <div className="bg-cyan-400 text-white py-2 px-4">
                <div className="container mx-auto flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4" />
                            <span>+880 188 99 77 951</span>
                        </div>
                        <div className="hidden sm:flex items-center">
                            <span className="mx-2">|</span>
                            <span>+880 188 99 77 952</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4" />
                        <span className="hidden sm:inline">help@europeanit-inst.com</span>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <a href="/" className="flex items-center">
                            <div className="text-2xl font-bold text-cyan-400">EUROPEAN IT</div>
                        </a>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center space-x-8">
                            <div className="relative">
                                <button
                                    className="flex items-center space-x-1 text-gray-700 hover:text-cyan-400 transition-colors"
                                    onMouseEnter={() => setIsAllCourseOpen(true)}
                                    onMouseLeave={() => setIsAllCourseOpen(false)}
                                >
                                    <span>All Course</span>
                                    <ChevronDown className="w-4 h-4" />
                                </button>

                                {/* All Course Mega Menu */}
                                {isAllCourseOpen && (
                                    <div
                                        className="absolute top-full left-0 w-screen max-w-6xl bg-white border border-gray-200 shadow-lg z-50 -ml-32 mt-5"
                                        onMouseEnter={() => setIsAllCourseOpen(true)}
                                        onMouseLeave={() => setIsAllCourseOpen(false)}
                                    >
                                        <div className="flex gap-8 p-8">
                                            {/* Development */}
                                            <div>
                                                <h3 className="font-semibold text-gray-800 mb-4 text-lg">DEVELOPMENT</h3>
                                                <ul className="space-y-3">
                                                    {developmentCourses.map((course, index) => (
                                                        <li key={index}>
                                                            <a
                                                                href="#"
                                                                className="flex items-center justify-between text-gray-600 hover:text-cyan-400 transition-colors text-sm"
                                                            >
                                                                <span>{course.name}</span>
                                                                {course.tag && (
                                                                    <span className={`px-2 py-1 text-xs text-white rounded ${course.tagColor} ml-2`}>
                                                                        {course.tag}
                                                                    </span>
                                                                )}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Design */}
                                            <div>
                                                <h3 className="font-semibold text-gray-800 mb-4 text-lg">DESIGN</h3>
                                                <ul className="space-y-3">
                                                    {designCourses.map((course, index) => (
                                                        <li key={index}>
                                                            <a
                                                                href="#"
                                                                className="flex items-center justify-between text-gray-600 hover:text-cyan-400 transition-colors text-sm"
                                                            >
                                                                <span>{course.name}</span>
                                                                {course.tag && (
                                                                    <span className={`px-2 py-1 text-xs text-white rounded ${course.tagColor} ml-2`}>
                                                                        {course.tag}
                                                                    </span>
                                                                )}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>

                                                <h3 className="font-semibold text-gray-800 mb-4 mt-8 text-lg">MARKETING & OTHERS</h3>
                                                <ul className="space-y-3">
                                                    {marketingCourses.map((course, index) => (
                                                        <li key={index}>
                                                            <a
                                                                href="#"
                                                                className="flex items-center justify-between text-gray-600 hover:text-cyan-400 transition-colors text-sm"
                                                            >
                                                                <span>{course.name}</span>
                                                                {course.tag && (
                                                                    <span className={`px-2 py-1 text-xs text-white rounded ${course.tagColor} ml-2`}>
                                                                        {course.tag}
                                                                    </span>
                                                                )}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Networking */}
                                            <div>
                                                <h3 className="font-semibold text-gray-800 mb-4 text-lg">NETWORKING</h3>
                                                <ul className="space-y-3">
                                                    {networkingCourses.map((course, index) => (
                                                        <li key={index}>
                                                            <a
                                                                href="#"
                                                                className="flex items-center justify-between text-gray-600 hover:text-cyan-400 transition-colors text-sm"
                                                            >
                                                                <span>{course.name}</span>
                                                                {course.tag && (
                                                                    <span className={`px-2 py-1 text-xs text-white rounded ${course.tagColor} ml-2`}>
                                                                        {course.tag}
                                                                    </span>
                                                                )}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>

                                                <h3 className="font-semibold text-gray-800 mb-4 mt-8 text-lg">BUNDLES COURSE</h3>
                                                <ul className="space-y-3">
                                                    {bundlesCourses.map((course, index) => (
                                                        <li key={index}>
                                                            <a href="#" className="text-gray-600 hover:text-cyan-400 transition-colors text-sm">
                                                                {course.name}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* 4th Industrial Revolution */}
                                            <div>
                                                <h3 className="font-semibold text-gray-800 mb-4 text-lg">
                                                    4<sup>TH</sup> INDUSTRIAL REVOLUTION
                                                </h3>
                                                <ul className="space-y-3">
                                                    {industrialCourses.map((course, index) => (
                                                        <li key={index}>
                                                            <a
                                                                href="#"
                                                                className="flex items-center justify-between text-gray-600 hover:text-cyan-400 transition-colors text-sm"
                                                            >
                                                                <span>{course.name}</span>
                                                                {course.tag && (
                                                                    <span className={`px-2 py-1 text-xs text-white rounded ${course.tagColor} ml-2`}>
                                                                        {course.tag}
                                                                    </span>
                                                                )}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>

                                                <h3 className="font-semibold text-gray-800 mb-4 mt-8 text-lg">INDUSTRIAL ATTACHMENT</h3>
                                                <ul className="space-y-3">
                                                    {industrialAttachment.map((course, index) => (
                                                        <li key={index}>
                                                            <a
                                                                href="#"
                                                                className="flex items-center justify-between text-gray-600 hover:text-cyan-400 transition-colors text-sm"
                                                            >
                                                                <span>{course.name}</span>
                                                                {course.tag && (
                                                                    <span className={`px-2 py-1 text-xs text-white rounded ${course.tagColor} ml-2`}>
                                                                        {course.tag}
                                                                    </span>
                                                                )}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="relative">
                                <button
                                    className="flex items-center space-x-1 text-cyan-400 hover:text-cyan-500 transition-colors"
                                    onMouseEnter={() => setIsPopularCoursesOpen(true)}
                                    onMouseLeave={() => setIsPopularCoursesOpen(false)}
                                >
                                    <span>Popular Courses</span>
                                    <ChevronDown className="w-4 h-4" />
                                </button>

                                {/* Popular Courses Dropdown */}
                                {isPopularCoursesOpen && (
                                    <div
                                        className="absolute top-full left-0 w-screen max-w-4xl bg-white border border-gray-200 shadow-lg z-50 -ml-32 mt-5"
                                        onMouseEnter={() => setIsPopularCoursesOpen(true)}
                                        onMouseLeave={() => setIsPopularCoursesOpen(false)}
                                    >
                                        <div className="grid grid-cols-2 gap-8 p-8">
                                            <div>
                                                <h3 className="font-semibold text-gray-800 mb-4 text-lg">ONLINE COURSE</h3>
                                                <ul className="space-y-3">
                                                    {onlineOfflineCourses.map((course, index) => (
                                                        <li key={index}>
                                                            <a
                                                                href="#"
                                                                className="flex items-center justify-between text-gray-600 hover:text-cyan-400 transition-colors text-sm"
                                                            >
                                                                <span>{course.name}</span>
                                                                {course.tag && (
                                                                    <span className={`px-2 py-1 text-xs text-white rounded ${course.tagColor} ml-2`}>
                                                                        {course.tag}
                                                                    </span>
                                                                )}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-800 mb-4 text-lg">OFFLINE COURSE</h3>
                                                <ul className="space-y-3">
                                                    {onlineOfflineCourses.map((course, index) => (
                                                        <li key={index}>
                                                            <a
                                                                href="#"
                                                                className="flex items-center justify-between text-gray-600 hover:text-cyan-400 transition-colors text-sm"
                                                            >
                                                                <span>{course.name}</span>
                                                                {course.tag && (
                                                                    <span className={`px-2 py-1 text-xs text-white rounded ${course.tagColor} ml-2`}>
                                                                        {course.tag}
                                                                    </span>
                                                                )}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <a href="/freelancing" className="text-gray-700 hover:text-cyan-400 transition-colors">
                                Freelancing
                            </a>

                            <div className="relative">
                                <button
                                    className="flex items-center space-x-1 text-gray-700 hover:text-cyan-400 transition-colors"
                                    onMouseEnter={() => setIsSuccessStoriesOpen(true)}
                                    onMouseLeave={() => setIsSuccessStoriesOpen(false)}
                                >
                                    <span>Success Stories</span>
                                    <ChevronDown className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="relative">
                                <button
                                    className="flex items-center space-x-1 text-gray-700 hover:text-cyan-400 transition-colors"
                                    onMouseEnter={() => setIsMediaOpen(true)}
                                    onMouseLeave={() => setIsMediaOpen(false)}
                                >
                                    <span>Media</span>
                                    <ChevronDown className="w-4 h-4" />
                                </button>
                            </div>

                            <a href="/about" className="text-gray-700 hover:text-cyan-400 transition-colors">
                                About
                            </a>

                            <a href="/contact" className="text-gray-700 hover:text-cyan-400 transition-colors">
                                Contact
                            </a>
                        </nav>

                        {/* Admission Button */}
                        <button className="hidden lg:inline-flex bg-cyan-400 hover:bg-cyan-500 text-white px-6 py-2 rounded-full">
                            ADMISSION NOW
                        </button>

                        {/* Mobile Menu Button */}
                        <button className="lg:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden bg-white border-t border-gray-200">
                        <div className="px-4 py-2 space-y-2">
                            <a href="#" className="block py-2 text-gray-700 hover:text-cyan-400">
                                All Course
                            </a>
                            <a href="#" className="block py-2 text-cyan-400">
                                Popular Courses
                            </a>
                            <a href="/freelancing" className="block py-2 text-gray-700 hover:text-cyan-400">
                                Freelancing
                            </a>
                            <a href="#" className="block py-2 text-gray-700 hover:text-cyan-400">
                                Success Stories
                            </a>
                            <a href="#" className="block py-2 text-gray-700 hover:text-cyan-400">
                                Media
                            </a>
                            <a href="/about" className="block py-2 text-gray-700 hover:text-cyan-400">
                                About
                            </a>
                            <a href="/contact" className="block py-2 text-gray-700 hover:text-cyan-400">
                                Contact
                            </a>
                            <button className="w-full mt-4 bg-cyan-400 hover:bg-cyan-500 text-white py-2 rounded-full">
                                ADMISSION NOW
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header;