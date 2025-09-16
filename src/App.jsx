
import './App.css'
import Count from './count'; 
import Batsman from './batsman'; 

function App() {
function handel(){
  alert("Hello World")
}
const handel3 =()=>alert("Hello World 3")

function sum (num){
  alert(num+num)
}
  return (
    <>
      
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Count></Count>

      {/* <button onclick ="handel()">Click 1</button> */}
      <button onClick={handel}>Click 2</button >
      <button onClick={function handel(){
  alert("Hello World 2")
}} >Click 3</button>
      <button onClick={handel3}>Click 4</button>
      <button onClick={()=>alert("Hello World 4")}>Click 5</button>
      <button onClick={()=>sum(3)}>click 2.0</button>
      </>
      
  )
}

export default App
