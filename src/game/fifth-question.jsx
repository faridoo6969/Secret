import React from 'react'
import { Link } from 'react-router-dom'

export const Fifth = () => {
  return (
    <>
    <div className='flex flex-col gap-10 justify-center items-center mt-32'>
      <div className='text bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>
        What is your proffesion?
      </div>
        <div className='flex flex-row gap-10'>
          <div className='group max-sm:w-[50px] max-sm:h-[50px] text-white bg-gradient-to-b from-purple-300 to-pink-300  w-[200px] h-[200px] flex flex-row items-center justify-center'>
          <div className=' '>a</div>
        </div>
        <div className='group max-sm:w-[50px] max-sm:h-[50px] text-white bg-gradient-to-b from-purple-300 to-pink-300  w-[200px] h-[200px] flex flex-row items-center justify-center'>
          <div className=' '>b</div>
        </div>
        <Link to={"/sixth-question"}>
        <div className='group max-sm:w-[50px] max-sm:h-[50px] text-white bg-gradient-to-b from-purple-300 to-pink-300  w-[200px] h-[200px] flex flex-row items-center justify-center'>
          <div className=' '>c</div>
        </div>
        </Link>
        
        <div className='group max-sm:w-[50px] max-sm:h-[50px] text-white bg-gradient-to-b from-purple-300 to-pink-300  w-[200px] h-[200px] flex flex-row items-center justify-center'>
          <div className=' '>d</div>
        </div>
      </div>
      <ol className='list-[lower-alpha] pl-6 text bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>
        <li>Computer Sciences</li>
        <li>Mechanic</li>
        <li>7adane (b3rf mano 7adane bas nsit shu bi samou)</li>
        <li>Electritian</li>
      </ol>
    </div>
    </>
  )
}
