import React from 'react'
import { Link } from 'react-router-dom'

export const Joke = () => {
  return (
    <>
    <div className='text bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mt-36 mb-10'>
      A7a tele3 badik te5tebri ma3loumetik ma tweka3t rja3i rja3i la wara ma kenet 3emel 7seb
    </div>
    <Link to={"/break-page"}>
      <button className='bg-gradient-to-b from-purple-400 to-pink-400 w-[100px] h-[40px]'>
        Back
      </button>
    </Link>
    </>
  )
}
