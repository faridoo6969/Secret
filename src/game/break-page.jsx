import React from 'react'
import { Link } from 'react-router-dom'

export const Break = () => {
  return (
    <>
      <div className='flex felx-col items-center justify-center mt-32 mb-10'>
        <div className='text bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>
          <div>Hala2 fi 3ena 5iyaren</div>
          <div>Ya mnru7 3al as2ile l 3ame ya mndal 3al as2ile 3anik</div>
        </div>
                      
      </div>
      <div className='flex flex-row items-center justify-center gap-10 '>
        <Link to={"/joke-page"}>
          <button className='bg-gradient-to-b from-purple-400 to-pink-400 w-[100px] h-[40px] text-white'>3ame</button>
        </Link>
        <Link to={"/fifth-question"}>
          <button className='bg-gradient-to-b from-purple-400 to-pink-400 w-[100px] h-[40px] text-white'>Najwa</button>
        </Link>
      </div>
      
    </>
  )
}
