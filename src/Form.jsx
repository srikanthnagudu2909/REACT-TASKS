import React, { useState } from 'react'

function Form() {
    const[form,setform]=useState({name:"",email:"",pass:""})
    const[error,seterror]=useState("")
    const handlesubmit=()=>{
     if(!form.name||!form.email||!form.pass){
        seterror("all fields are required")
     }else{
        seterror("")
        alert("submited")
     }
    }
  return (
    <div>
        <input placeholder='Name' onChange={(e)=>setform({...form,name:e.target.value})} />
        <input placeholder='Email' onChange={(e)=>setform({...form,email:e.target.value})}/>
        <input placeholder='Password' onChange={(e)=>setform({...form,pass:e.target.value})}/>
        <button onClick={handlesubmit}>submit</button>
        <p>{error}</p>
    </div>
  )
}

export default Form