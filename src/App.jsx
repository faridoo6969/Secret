import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import {Home} from './main-page/home'

import { First } from './game/first-question'
import { Sec } from './game/sec-question'
import { Third } from './game/third-question'
import { Fourth } from './game/fourth-question'
import { Break } from './game/break-page'
import { Joke } from './game/joke-page'
import { Fifth } from './game/fifth-question'
import { Sixth } from './game/sixth-question'
import { Last } from './game/last-question'
import { Congrats } from './game/congrats-page'
import { Message } from './game/message'

function App() {
    return (
    <>
      <Routes>
        <Route element={<Home/>} path="/"/>
        <Route element={<First/>} path="/first-question"/>
        <Route element={<Sec/>} path='/sec-question' />
        <Route element={<Third/>} path='/third-question' />
        <Route element={<Fourth/>} path='/fourth-question' />
        <Route element={<Break/>} path='/break-page' />
        <Route element={<Joke/>} path='/joke-page' />
        <Route element={<Fifth/>} path='/fifth-question' />
        <Route element={<Sixth/>} path='/sixth-question' />
        <Route element={<Last/>} path='/last-question' />
        <Route element={<Congrats/>} path='/congrats-page' />
        <Route element={<Message/>} path='/message' />
      </Routes>
    </>
  )
}

export default App
