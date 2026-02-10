import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import CourseCard from './CourseCard';
import { Link } from 'react-router-dom';

const CoursesSection = () => {
  const { allCourses } = useContext(AppContext);

  return (
    <div className="py-20 md:py-32 w-full px-4 md:px-16 lg:px-24 flex flex-col items-center" style={{ backgroundColor: '#B0E0E6' }}>

      {/* Header Module */}
      <div className="max-w-4xl text-center mb-16 md:mb-24">
        <div className="inline-block px-3 py-1 border border-[#4B87F8]/20 mb-6">
          <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em]" style={{ color: '#4B87F8' }}>
            Trending_Courses
          </span>
        </div>
        <h2 className="text-3xl md:text-6xl font-black uppercase italic leading-none mb-6" style={{ color: '#4B87F8' }}>
          Top Rated <br />
          <span className="relative">
            Courses
            <div className="absolute -inset-x-2 bottom-2 md:bottom-4 h-2 md:h-4 bg-[#FFD700] -z-10 -rotate-1"></div>
          </span>
        </h2>
        <p className="text-sm md:text-lg font-bold uppercase tracking-tight max-w-2xl mx-auto opacity-60 leading-tight" style={{ color: '#4B87F8' }}>
          Discover our most popular courses, handpicked for your success. <br /> High-quality education taught by industry experts.
        </p>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 w-full mb-20 md:mb-24">
        {allCourses.slice(0, 4).map((course, index) => (
          <CourseCard key={index} course={course} />
        ))}
      </div>

      {/* Action Module */}
      <div className="flex flex-col items-center gap-6">
        <div className="h-px w-24 bg-[#4B87F8]/10"></div>
        <Link
          to={'/course-list'}
          onClick={() => scrollTo(0, 0)}
          className="group relative px-12 py-4 font-black uppercase tracking-widest text-sm transition-all duration-200 hover:-translate-y-1 hover:-translate-x-1 active:translate-x-0 active:translate-y-0 active:shadow-none"
          style={{
            backgroundColor: '#4B87F8',
            color: 'white',
            border: '2px solid white',
            boxShadow: '6px 6px 0px 0px #FFD700',
            transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
          }}
        >
          <span className="relative z-10">Show All Courses</span>
          <div className="absolute inset-0 bg-white translate-x-[2px] translate-y-[2px] -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all opacity-0 group-hover:opacity-10"></div>
        </Link>
        <div className="text-[9px] font-black opacity-30 uppercase tracking-[0.5em]" style={{ color: '#4B87F8' }}>
          View_Full_Catalog
        </div>
      </div>
    </div>
  );
};

export default CoursesSection;
