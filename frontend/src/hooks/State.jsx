import React, { useEffect, useState } from 'react'

const State = () => {
    const [count,setcount]=useState(2)
    const [Like,setLike]=useState(0)
    useEffect(()=>{
      console.log('count clicked'); 
    },[count])
  return (
    <div>
        <h3>count:{count}</h3>
        <button onClick={()=>setcount(count-1)}>Decrese</button>
        <button onClick={()=>setcount(count+1)}>Increse</button>
        <h3>Like:{Like}</h3>
        <button onClick={()=>setLike(Like +1 )}>👍</button>
        <button onClick={()=>setLike(Like -1 )}>👎</button>
    </div>
  )
}

export default State