import React from 'react'

const SectionTitle = ({heading, subHeading}) => {
  return (
    <div className='py-10 text-center w-full lg:w-3/6 m-auto'>
      <p className='mb-2 italic text-[#D99904]'>{subHeading}</p>
      <h3 className='text-xl lg:text-4xl border-amber-50 border-t-2 border-b-2 py-2 uppercase'>{heading}</h3>
    </div>
  )
}

export default SectionTitle