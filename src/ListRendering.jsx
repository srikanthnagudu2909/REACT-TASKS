import React, { useState } from 'react'

function ListRendering() {
    const[items,setitems]=useState([])
    const[val,setval]=useState("")
    console.log(items)
  return (
    <div>
        <input onChange={(e)=>setval(e.target.value)}/>
        <button onClick={()=>setitems([...items,val])}>submit</button>
        {items.map((k,i)=>(
            <div key={i}>
                <p>{k}</p>
                <button onClick={()=>setitems(items.filter((_,idex)=>idex!==i))}>delete</button>
            </div>
        ))}
    </div>
  )
}

export default ListRendering