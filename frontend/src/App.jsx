import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0)
  function increment(){
    if(count <100){
      setCount(count+1);
    }
    console.log(count);
  }
  function decrement(){
    if(count > 0){
      setCount(count-1);

    }
    console.log(count);
  }
  return (
    <>
    <div className="container">
    <h1>Counter Application</h1>
    
     <p>{count}</p>
     <button onClick={increment}>+</button>
     <button onClick={decrement}>-</button>
     </div>
    </>
  );
}

export default App;
