import React from 'react'
import { Link } from 'react-router-dom'

export const Last = () => {
  return (
    <>
      <div className='flex flex-col gap-10 justify-center items-center mt-32'>
      <div className='text bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>
        Last question, Choose an answer.
      </div>
        <div className='flex flex-row gap-10'>
          <Link to={"/congrats-page"}>
          <div className='group max-sm:w-[50px] max-sm:h-[50px] text-white bg-gradient-to-b from-purple-300 to-pink-300  w-[200px] h-[200px] flex flex-row items-center justify-center'>
          <div className=' '>a</div>
          
        </div>
        </Link>
        <Link to={"/congrats-page"}>
        <div className='group max-sm:w-[50px] max-sm:h-[50px] text-white bg-gradient-to-b from-purple-300 to-pink-300  w-[200px] h-[200px] flex flex-row items-center justify-center'>
          <div className=' '>b</div>
        </div>
        </Link>
        <Link to={"/congrats-page"}>
        <div className='group max-sm:w-[50px] max-sm:h-[50px] text-white bg-gradient-to-b from-purple-300 to-pink-300  w-[200px] h-[200px] flex flex-row items-center justify-center'>
          <div className=' '>c</div>
        </div>
        </Link>
        
        <Link to={"/congrats-page"}>
        <div className='group max-sm:w-[50px] max-sm:h-[50px] text-white bg-gradient-to-b from-purple-300 to-pink-300  w-[200px] h-[200px] flex flex-row items-center justify-center'>
          <div className=' '>d</div>
        </div>
        </Link>
      </div>
      <ol className='list-[lower-alpha] pl-6 text bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>
        <li>This one</li>
        <li>Or this one</li>
        <li>Or this one</li>
        <li>Or this one</li>
      </ol>
    </div>
    </>
  )
}
