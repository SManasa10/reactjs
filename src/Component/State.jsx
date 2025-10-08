import React,{useState} from 'react'


 function State() {
    const[count,setcount]=useState(0)
  return (
    <div>
        <h1>count:{count}</h1>
        <button onClick={()=>setcount(count+1)}>Increment</button>
        <button onClick={()=>setcount(count-1)}>Decrement</button>
    </div>
  )
}
export default State
