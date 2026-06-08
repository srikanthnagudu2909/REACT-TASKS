import axios from 'axios'
import React, { useEffect, useState } from 'react'

function Crud() {
    const [user,setUser]=useState([])
    const [name,setName]=useState()
    const  [edit,setEdit]=useState(null)
    useEffect(()=>{
    axios.get("https://dummyjson.com/users").then((res)=>{
        console.log(res.data.users,"dataa")
        setUser(res.data.users)})
    },[])
    // console.log(user,"data check")
    const handleDelete=(index)=>{
    const deletedata=user.filter((_,i)=>i!==index)
    setUser(deletedata)
    }
    const handleEdit=(index)=>{
    setName(user[index].firstName)
    setEdit(index)
    }
    const handlesubmit=()=>{ 
    if(!name) return
    if(edit!==null){
        const update=[...user]
        update[edit]={
            ...update[edit],
            firstName:name
        }
        // console.log(update,"updated data",update[edit],"id")
        setUser(update)
   
    }else{
        const newUser = {
        id: Date.now(),
        firstName: name
      }
        setUser([...user,newUser])
    }
    setName("")
    setEdit(null)
    }
  return (
    <>
    <div>
    <input type='text' value={name} onChange={(e)=>setName(e.target.value)}/>
    <button onClick={handlesubmit}>{edit!==null?"Update":"ADD"}</button>
    </div>
    <div>
        {user.map((u,index)=>(
            <div key={index}>
                <p>{u.firstName}</p>
                <p>{u.lastName}</p>
                <button onClick={()=>handleEdit(index)}>edit</button>
                <button onClick={()=>handleDelete(index)}>delete</button>
            </div>
        ))}
    </div>
    </>
  )
}

export default Crud