import React from 'react'
import { Link } from 'react-router-dom'

export const Congrats = () => {
  return (
    <>
      <div className='text bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mt-40 mb-10'>
        <div>5elasna woooooooooooooooo I hope you liked it</div>
        <div>And lastly I have a message for you press the button below.</div>
      </div>
      <Link to={"/message"}>
        <button className='text-white bg-gradient-to-b from-purple-400 to-pink-400 w-[100px] h-[40px]'>Message</button>
      </Link>

    </>
  )
}
