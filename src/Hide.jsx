import React, { useState } from 'react'

function Hide() {
    const [show,setShow]=useState(false)
  return (
    <div>
    <input type={show?"text":"password"} placeholder='Enter Password'/>
    <button onClick={(e)=>setShow(!show)}>{show?"Hide":"Show"}</button>
   </div>
  )
}

export default Hide