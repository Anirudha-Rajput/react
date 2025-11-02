import React from 'react'

const Card = ({user,data,index,handleRemove}) => {
  return (
    <div className='h-full w-42 rounded-2xl bg-blue-200 flex flex-col items-center p-2'>

      <div className='h-14 w-14 rounded-full overflow-hidden'>
        <img className='h-full object-cover w-full' src={data.image} alt="" />
      </div>
     
        <h1 className='font-semibold mt-1'>{data.name}</h1>
        <p className='text-center tracking-tight leading-0.1 text-xs font-semibold'>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
        <button onClick={()=>handleRemove(index)} className='px-2 mt-2  bg-blue-500 rounded-md'>remove</button>
    
    </div>
  )
}

export default Card