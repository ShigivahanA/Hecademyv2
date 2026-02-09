import React, { useContext } from 'react'
import { useClerk, useUser } from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'

const CallToAction = () => {
  const { openSignIn } = useClerk()
  const { isSignedIn } = useUser()
  const { isEducator } = useContext(AppContext)
  const navigate = useNavigate()

  const handleGetStarted = () => {
    if (!isSignedIn) {
      openSignIn()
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
    <div className='py-24 md:py-40 w-full px-4 md:px-16 lg:px-24 flex flex-col items-center relative overflow-hidden' style={{ backgroundColor: '#1D1616' }}>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-32 bg-[#8E1616] -rotate-3 opacity-5 pointer-events-none"></div>

      {/* Header Module */}
      <div className="relative z-10 flex flex-col items-center max-w-4xl text-center">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em]" style={{ color: '#D84040' }}>
            SYSTEM_OVERRIDE_INITIATED
          </span>
        </div>

        <h1 className='text-4xl md:text-7xl font-black uppercase italic leading-[0.9] mb-8' style={{ color: '#EEEEEE' }}>
          Take Control <br />
          <span className="relative inline-block px-4">
            Of Your Intel
            <div className="absolute inset-0 bg-[#EEEEEE] -rotate-1 -z-10 shadow-[6px_6px_0_0_#D84040]"></div>
            <span className="absolute inset-0 flex items-center justify-center text-[#1D1616] -rotate-1">Of Your Intel</span>
          </span>
        </h1>

        <p className='font-bold uppercase tracking-tight opacity-60 max-w-2xl text-sm md:text-lg mb-12' style={{ color: '#EEEEEE' }}>
          Deploy your cognitive resources with surgical precision. <br /> Master the architecture of modern intelligence.
        </p>

        {/* Action Controls */}
        <div className='flex flex-col sm:flex-row items-center gap-8 mt-4'>
          <button
            onClick={handleGetStarted}
            className='group relative px-14 py-5 font-black uppercase tracking-widest text-base transition-all duration-200 hover:-translate-y-1 hover:-translate-x-1 active:translate-x-0 active:translate-y-0 active:shadow-none'
            style={{
              backgroundColor: '#D84040',
              color: '#1D1616',
              border: '2.5px solid #1D1616',
              boxShadow: '6px 6px 0px 0px #EEEEEE',
              transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
          >
            <span className="relative z-10">Deploy_Now</span>
            <div className="absolute inset-0 bg-white translate-x-[2px] translate-y-[2px] -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all opacity-0 group-hover:opacity-20"></div>
          </button>

          <button
            onClick={handleLearnMore}
            className='px-4 py-2 text-sm font-black uppercase tracking-[0.3em] border-b-4 transition-all duration-200 hover:tracking-[0.5em] hover:text-[#D84040] hover:border-b-[#D84040] group active:translate-y-1'
            style={{ color: '#EEEEEE', borderBottomColor: '#EEEEEE' }}
          >
            Explore_Archives
          </button>
        </div>

        {/* Bottom Technical Decal */}
        <div className="mt-20 flex gap-4 opacity-20">
          <div className="w-12 h-1 bg-white"></div>
          <div className="w-4 h-1 bg-white"></div>
          <div className="w-2 h-1 bg-white"></div>
        </div>
      </div>
    </div>
  )
}

export default CallToAction