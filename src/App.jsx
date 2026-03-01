import {useState}from 'react';
import "./App.css";
function App(){
  const [count,setCount]=useState(0);
  function add(){
    setCount(count+1);
  }
   function sub(){
    setCount(count-1);
  }
  return(
    <>

    <h1>Welcome to counter app</h1>
    <div className='container'>
    
     <div className='inner'>
   
    <p>{count}</p>
    </div>
     <button onClick={add} className='btn1'>+</button>
    <button onClick={sub} className='btn2'>-</button>
    </div>
    </>
  )
}
export default App;
