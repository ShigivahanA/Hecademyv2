import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'

const CourseCard = ({ course }) => {
  const { currency, calculateRating, enrolledCourses } = useContext(AppContext)

  const getCourseId = (id) => {
    if (!id) return ''
    if (typeof id === 'string') return id
    if (id.$oid) return id.$oid
    if (id.toString) return id.toString()
    if (id.buffer && id.buffer.data) return String(id.buffer.data.join(''))
    return String(id)
  }

  const courseId = getCourseId(course._id)

  // ✅ Check if this course is already enrolled
  const isEnrolled = enrolledCourses?.some(
    (enrolled) => getCourseId(enrolled._id) === courseId
  )

  return (
    <Link
      onClick={() => scrollTo(0, 0)}
      to={`/course/${courseId}`}
      className="group relative flex flex-col items-stretch transition-all duration-300 hover:-translate-y-1.5 active:translate-y-0"
    >
      {/* Background Layer - High Contrast Light */}
      <div
        className="absolute inset-0 border-[2.5px] shadow-[4px_4px_0_0_silver] transition-all duration-300 group-hover:shadow-[6px_6px_0_0_#FFD700]"
        style={{
          clipPath: 'polygon(0 0, 90% 0, 100% 10%, 100% 100%, 0 100%)',
          backgroundColor: 'white',
          borderColor: '#4B87F8'
        }}
      >
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(#4B87F8 1px, transparent 1px)', backgroundSize: '8px 8px' }}></div>
      </div>

      {/* Side Label */}
      <div className="absolute -left-0.5 top-6 bottom-6 w-5 flex items-center justify-center" style={{ backgroundColor: '#4B87F8' }}>
        <span className="whitespace-nowrap -rotate-90 text-[7px] font-black uppercase tracking-widest text-white">
          Module_{courseId.slice(-4)}
        </span>
      </div>

      {/* Main Container */}
      <div className="relative pl-7 pr-4 pt-4 pb-4 flex flex-col h-full">

        {/* Header */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-[9px] font-black uppercase tracking-tighter" style={{ color: 'silver' }}>
            HC - Unit_{courseId.slice(-4)}
          </span>
          {isEnrolled && (
            <div className="text-white text-[8px] font-black px-1.5 py-0.5 border-[2px] shadow-[1px_1px_0_0_#FFD700]" style={{ backgroundColor: '#4B87F8', borderColor: 'white' }}>
              ENROLLED
            </div>
          )}
        </div>

        {/* Thumbnail - Muted Overlay */}
        <div className="relative aspect-[16/10] w-full mb-3 border-[2px] overflow-hidden" style={{ borderColor: 'silver', backgroundColor: 'silver' }}>
          <img
            className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
            src={course.courseThumbnail}
            alt={course.courseTitle}
          />
          <div className="absolute inset-0 opacity-20 mix-blend-multiply group-hover:opacity-0 transition-opacity" style={{ backgroundColor: '#4B87F8' }}></div>
        </div>

        {/* Title */}
        <div className="flex-grow">
          <h3 className="text-base font-black leading-tight uppercase italic mb-3 line-clamp-2" style={{ color: '#4B87F8' }}>
            {course.courseTitle}
          </h3>

          {/* Metadata Bar */}
          <div className="flex items-center justify-between border-y-[2px] py-2 my-2" style={{ borderTopColor: 'silver', borderBottomColor: 'silver' }}>
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-black text-white border px-1" style={{ backgroundColor: '#FFD700', borderColor: '#4B87F8' }}>
                {calculateRating(course).toFixed(1)}
              </span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    src={i < Math.floor(calculateRating(course)) ? assets.star : assets.star_blank}
                    alt="star"
                    className="w-2.5 h-2.5"
                    style={{
                      filter: i < Math.floor(calculateRating(course))
                        ? 'drop-shadow(1px 1px 0px silver) saturate(4) hue-rotate(-30deg)'
                        : 'grayscale(1) opacity(0.2)'
                    }}
                  />
                ))}
              </div>
            </div>
            <span className="text-xs font-black italic" style={{ color: '#4B87F8' }}>
              {currency}{(course.coursePrice - (course.discount * course.coursePrice) / 100).toFixed(0)}
            </span>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center justify-end mt-2">
          <div className="flex items-center gap-1.5 group/btn">
            <span className="text-[9px] font-black uppercase tracking-widest" style={{ color: 'silver' }}>
              Join_Course
            </span>
            <div className="w-6 h-6 border-2 flex items-center justify-center bg-white group-hover:bg-[#4B87F8] group-hover:text-white transition-colors" style={{ borderColor: '#FFD700' }}>
              <span className="text-sm font-black">→</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default CourseCard
