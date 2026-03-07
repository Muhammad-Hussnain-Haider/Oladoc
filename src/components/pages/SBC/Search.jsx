import React from 'react'

const Search = () => {
  return (
    <div className=' ml-28 flex flex-col gap-5'> 
      <div className='mt-8'>
        <p className='text-[10px]'><span className='cursor-pointer text-[#006]'>HOME</span> / CONDITIONS</p>
      </div>
      <div className='pb-4  flex flex-col gap-3'>
        <p className='text-[24px] text-[#006] font-medium'>Find a doctor by condition in Islamabad</p>
        <input
                type="search"
                placeholder="Search by Condition"
                className="w-220 px-3 py-2.5 text-sm border border-gray-300  bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-500 placeholder:text-[16px] "
              />
      </div>
    </div>
  )
}

export default Search
