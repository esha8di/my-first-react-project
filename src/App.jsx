
import './App.css'
import Counter from './count'
// import Sixes from './sixes'

function App() {

  const handleclick= ()=>{
    alert('please do some code vai')
  }

  const handleAdd = (num) =>{

    const add=num +5;

    alert(add)

  }
  

  return (
    <>
      
      <h1>Vite + React</h1>
      {/* <Sixes></Sixes> */}
      <Counter></Counter>
      <br></br>
      <button onClick={handleclick}>Click me</button>
      <button onClick={()=>{handleAdd(10)}}>Add 5</button>
    </>
  )
}

export default App
