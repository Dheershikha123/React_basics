import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // let counter=25  another way is below this line using useState
  const [counter,setcounter]=useState(15) //we can use chaicounter in place of setcounter

  const addValue=()=>{
     console.log("clicked",counter);
    // counter=counter+1
    setcounter(counter+1)
    //setcounter((prevCounter)=>prevCounter+1) we can give any name inplaceof prevcounter 
  }
  const removeValue=()=>{
    console.log("clicked",counter);
    setcounter(counter-1)
  }
  //assignment so that addvalue donot go above 20 and remove below 0
  if(counter>20){
    setcounter(20)
  }
  if(counter<0){
    setcounter(0)
  }


  return (
    <>
      <h1>counter project</h1>
      <h2>Counter value:{counter}</h2>

      <button
      onClick={addValue}>Add value{counter}</button>
      <br></br>
      <button onClick={removeValue}>Remove value{counter}</button>
      <p>footer{counter}</p>
    </>
  )
}

export default App
// React Fiber is an ongoing reimplementation of React's core algorithm. It is the culmination of over two years of research by the React team.

// The goal of React Fiber is to increase its suitability for areas like animation, layout, and gestures. Its headline feature is incremental rendering: the ability to split rendering work into chunks and spread it out over multiple frames.

// Other key features include the ability to pause, abort, or reuse work as new updates come in; the ability to assign priority to different types of updates; and new concurrency primitives.
