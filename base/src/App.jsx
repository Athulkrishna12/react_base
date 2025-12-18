import React from 'react'
import axios from 'axios'
import { useState } from 'react'
function Third() {
  const[name,setName]=React.useState("")
  const[email,setEmail]=React.useState("")
  const[password,setPassword]=React.useState("")
 async function display(){
   console.log("first check", name, email, password);
   let b=await axios.post("http://localhost:3000/datastoredindataBase",{name,email,password})
   console.log(b.data);
   
  }
  return (
    <div>
      <input type="text" placeholder='name' onChange={(e)=>setName(e.target.value)} />
      <input type="text" placeholder='email'onChange={(e)=>setEmail(e.target.value)} />
      <input type="text" placeholder='password'onChange={(e)=>setPassword(e.target.value)} />
      <button onClick={display}>Click</button>
    </div>
  )
}

export default Third


