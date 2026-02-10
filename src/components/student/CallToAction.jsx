import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'

const CallToAction = () => {
  const { isEducator, token } = useContext(AppContext)
  const navigate = useNavigate()

  const handleGetStarted = () => {
    if (!token) {
      navigate('/login')
    } else if (isEducator) {
      navigate('/educator')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      navigate('/my-enrollments')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleLearnMore = () => {
    navigate('/course-list')
  }

  return (
    <div className='py-28 md:py-48 w-full px-6 md:px-16 lg:px-24 flex flex-col items-center relative overflow-hidden bg-[#B0E0E6]'>

      {/* Background Graphic */}

      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#4B87F8]/5 blur-[120px] rounded-full"></div>

      <div className="relative z-10 flex flex-col items-center max-w-5xl text-center">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-10 h-[2px] bg-[#4B87F8]"></div>
          <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em] text-[#4B87F8] italic">
            Start Your Journey
          </span>
          <div className="w-10 h-[2px] bg-[#4B87F8]"></div>
        </div>

        <h1 className='text-5xl md:text-8xl font-black uppercase italic leading-[0.85] mb-10 text-[#4B87F8] tracking-tighter'>
          Your Future <br />
          <span className="relative inline-block px-10">
            Starts Now
            <div className="absolute inset-0 bg-[#FFD700] -rotate-1 -z-10 shadow-[10px_10px_0_0_#4B87F808] rounded-2xl"></div>
          </span>
        </h1>

        <div className="relative w-full flex flex-col items-center mb-16">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-40 bg-[#FFF] -rotate-2 -z-0"></div>
          <p className='relative z-10 font-bold uppercase tracking-tight text-[#4B87F8]/60 max-w-2xl text-base md:text-xl leading-relaxed italic'>
            Stop waiting and start learning. Join our community of over 50,000 students <br className="hidden md:block" /> and gain the skills you need to achieve your goals today.
          </p>
        </div>

        {/* Interaction Hub */}
        <div className='flex flex-wrap items-center gap-6 md:gap-10 mt-4 w-full justify-center'>
          <button
            onClick={handleGetStarted}
            className='group relative px-12 md:px-16 py-5 md:py-6 bg-[#4B87F8] text-white rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-xs md:text-sm shadow-[10px_10px_0_0_#FFD700] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300 active:scale-95'
          >
            <span className="relative z-10 flex items-center gap-3">
              Get Started Now
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </span>
          </button>

          <button
            onClick={handleLearnMore}
            className='px-8 py-4 text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-[#4B87F8] border-b-4 border-[#FFD700] hover:border-[#4B87F8] hover:tracking-[0.6em] transition-all duration-300 group'
          >
            Explore Courses
          </button>
        </div>

        {/* Systematic Detail */}
        <div className="mt-28 flex flex-col items-center gap-4 opacity-50">
          <div className="text-[9px] font-black uppercase tracking-[1em] text-[#4B87F8]">SYSTEM_STATUS: ONLINE</div>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-[#4B87F8]"></div>
            <div className="w-2 h-2 rounded-full bg-[#FFD700]"></div>
            <div className="w-2 h-2 rounded-full bg-[#B0E0E6]"></div>
          </div>
        </div>
      </div>
    </div >
  )
}

export default CallToAction