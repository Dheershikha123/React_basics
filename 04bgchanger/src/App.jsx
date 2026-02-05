import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
export const colors = { olive: "#808000" }

function App() {
  const[color,setcolor]=useState(colors.olive)

  return (
    <>
        <div className="w-full h-screen duration-200"
        style={{backgroundColor: color}}>
          <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
            <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">test</div>
            <button className=""
          </div>
        </div>
    </>
  )
}

export default App
