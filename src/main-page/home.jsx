import React from 'react'
import { Link, Links } from 'react-router-dom'

export const Home = () => {
  return (
    <>
      <div className='text-[30px] flex flex-col max-sm:text-[19px] font-bold text-nowrap items-center justify-center mt-32'>
        <div>Welcome to the birthday website.</div>
        <div>let's have a little bit of fun shall we.</div>
        <div>You'll be answering some questions to progress. </div>
        <div>Answer every question correctly to move forward.</div>
        <div>Pres the button below to start the game.</div>
      </div>
      <Link to={"/first-question"}>
        <button className='bg-gradient-to-b from-purple-400 to-pink-400 w-[100px] h-[40px]'>Next</button>
      </Link>
    </>
      
  )
}
