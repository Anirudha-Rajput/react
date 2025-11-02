import React from 'react'
import { useState } from 'react'

const App = () => {
    
  const [formData,setFormData]= useState({name:"",email:""})
   const handleSubmit = (event)=>{
    event.preventDefault();
    console.log(formData) 
  }
  return (
    <div className='bg-blue-400'>

   <form action="" onSubmit={handleSubmit}>

    <input onChange={(event)=>setFormData({...formData,name:event.target.value})} type="text" placeholder='Name' />
    <input onChange={(event)=>setFormData({...formData,email:event.target.value})}  type="email" placeholder="email" />
    <input type="submit" />

   </form>

    </div>
  )
}

export default App