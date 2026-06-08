import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'

function Debouns() {
  const [search, setSearch] = useState("")
  useEffect(()=>{
    let timer=setTimeout(()=>{
   console.log(search,"searching...")
    },5000)
   return()=>{
    clearTimeout(timer)
   }
  },[search])

  return (
    <>
      <input type='text' value={search} onChange={(e)=>setSearch(e.target.value)}/>
      {/* <h1>{search}</h1>  */}
    </>
  )
}

export default Debouns
