import React from 'react'
import { Bookmark , BookmarkCheck} from 'lucide-react'
const Card = ({ data ,applyHandler,saveHandler,index}) => {
  const { company, logo, title, posted, tags, salary, location, isSaved,isApply } = data
  return (
    <div className='w-55 h-68 bg-white p-3 font-semibold rounded-md'>
      <div className='w-full  flex items-center justify-between font-gray-100 '><img className='h-8 rounded-full object-cover border' src={logo} alt="" />
        <button onClick={()=>saveHandler(index)} className='  flex px- text-sm border'>{isSaved ? "saved":"save"} <span  > {isSaved ? <BookmarkCheck size={18}/>:<Bookmark size={18} />}</span></button></div>

      <div className='flex mt-4'><h3 className=''>{company} <span className='text-xs text-gray-400'> {posted}</span></h3> </div>
      <h1 className='text-s '>{title}</h1>
      <div className='flex gap-1 mt-3'>
        {tags.map((elem) => (<h4 className='text-black text-xs bg-gray-200 px-2 rounded-md'>{elem} </h4>))}


      </div>
      <hr className='mt-6 text-gray-300 ' />
      <div className='flex items-center justify-between text-xs'><div>
        <h3>{salary}</h3>
        <span>{location}</span>
      </div>
        <button onClick={()=>(applyHandler(index))} className='bg-black text-white rounded-sm py-1 px-2'>{isApply ? "applied":"apply "}</button>
      </div>
    </div>
  )
}

export default Card