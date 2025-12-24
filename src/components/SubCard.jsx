import React from 'react'

const SubCard = ({ title, topic, img }) => {
  return (
    <div className='relative bg-[#111111]/80 backdrop-blur-sm border border-white/10 p-4 rounded-[40px] w-full h-[440px] transition-all duration-500 group-hover:border-purple-500/50 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] group-hover:-translate-y-2'>
      
      {/* Image Container */}
      <div className='w-full h-[60%] overflow-hidden rounded-[30px]'>
        <img 
            src={img} 
            alt={title} 
            className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
        />
      </div>

      {/* Content Container */}
      <div className='w-full h-[40%] pt-6 px-2'>
          <h1 className='text-white text-xl font-bold leading-tight group-hover:text-purple-400 transition-colors'>
            {title}
          </h1>
          <h3 className='text-gray-400 text-sm mt-2 font-medium uppercase tracking-widest'>
            Section : B
          </h3>
          <h3 className='text-purple-500 text-sm font-bold mt-1'>
            {topic}
          </h3>
      </div>
      
      {/* Subtle bottom glow line */}
      <div className='absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent transition-all duration-500 group-hover:w-[80%]'></div>
    </div>
  )
}

export default SubCard