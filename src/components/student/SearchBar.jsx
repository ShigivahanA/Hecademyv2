import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const SearchBar = ({ data }) => {

  const navigate = useNavigate()

  const [input, setInput] = useState(data ? data : '')

  const onSearchHandler = (e) => {
    e.preventDefault()

    navigate('/course-list/' + input)

  }

  return (
    <form
      onSubmit={onSearchHandler}
      className="max-w-2xl w-full flex items-center p-1 border-[2.5px] rounded-2xl transition-all duration-300 group shadow-[4px_4px_0_0_#EEEEEE] focus-within:shadow-[6px_6px_0_0_#D84040]"
      style={{
        backgroundColor: 'rgba(238, 238, 238, 0.05)',
        borderColor: '#EEEEEE'
      }}
    >
      <div className="flex items-center flex-grow pl-5 md:pl-7 h-12 md:h-14">
        {/* Minimal Search Icon */}
        <div
          className="w-10 h-10 flex items-center justify-center rounded-xl mr-3 group-focus-within:rotate-6 transition-all duration-500"
          style={{ backgroundColor: 'rgba(238, 238, 238, 0.1)' }}
        >
          <img
            className="w-5 opacity-40 group-focus-within:opacity-100 invert transition-all"
            src={assets.search_icon}
            alt="search"
          />
        </div>

        <input
          onChange={e => setInput(e.target.value)}
          value={input}
          type="text"
          className="w-full bg-transparent outline-none font-black text-base md:text-lg placeholder:font-medium uppercase"
          style={{ color: '#EEEEEE' }}
          placeholder="SEARCH_ARCHIVE..."
        />
      </div>

      <button
        type='submit'
        className="h-10 md:h-12 px-6 md:px-12 mr-1 rounded-xl border-[2.5px] text-white font-black uppercase tracking-widest text-xs md:text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#EEEEEE] active:translate-y-0 active:shadow-none"
        style={{
          backgroundColor: '#8E1616',
          borderColor: '#EEEEEE',
          transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
      >
        Search
      </button>
    </form>
  )
}

export default SearchBar