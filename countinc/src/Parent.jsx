import React, { useState } from 'react';

const Parent = () => {
    let[count,setCount]=useState(0)
    let updateCount=()=>{
        setCount(count+1)
    }
    let updateCount10=()=>{
        setCount(10)
    }
    
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={updateCount}>count</button>
      <button onClick={updateCount10}>count</button>
    </div>
  )
}

export default Parent