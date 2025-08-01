import React from 'react';
import Hero from '../Components/Homepage/Hero.jsx';
import PopularCourses from '../Components/Homepage/PopularCourses.jsx';
import IndustrialCourses from '../Components/Homepage/IndustrailCources.jsx';
import WhyChooseUs from '../Components/Homepage/WhyChooseUs.js';
import StudentFeedback from '../Components/Homepage/StudentFeedback.js';
import SupportTeam from '../Components/Homepage/SupportTeam.js';
import MediaCoverage from '../Components/Homepage/MediaCoverage.js';


function Home() {
  return (
    <div className="home">
        <Hero />
        <PopularCourses />
        <IndustrialCourses />
        <WhyChooseUs />
        <StudentFeedback />
        <SupportTeam />
        <MediaCoverage />
    </div>
  );
}

export default Home;