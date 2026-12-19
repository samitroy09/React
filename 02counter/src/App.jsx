import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const  [counter , setCounter] = useState(7)

 //let counter = 7

 const addValue = () => {
   //counter = counter+1;   
  //  setCounter(counter+1)

  setCounter(prevCounter => prevCounter +1)
  setCounter(prevCounter => prevCounter +1)
  setCounter(prevCounter => prevCounter +1)
  setCounter(prevCounter => prevCounter +1)


    //console.log("clicked", counter);
 }

 const removeValue = () => {
     setCounter(counter-1) 
 }
  
  return (
    <>
    <h1>Chai aur react</h1>
    <h2>Counter value: {counter} </h2>

    <button
    onClick={addValue}
    >Add value {counter}</button>
    <br/>
    <button
    onClick={removeValue}
    >remove value {counter}</button>
    <p>footer : {counter}</p>
    </>
    
  )
}

export default App
