import React, { useState } from 'react'
import { FaArrowRight } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa6";
const Project = () => {
    const [val, setval] = useState(false)
    return (
        <div className='h-screen w-full flex items-center justify-center'>
            <div className='h-38 w-60 bg-blue-100 rounded flex  relative overflow-hidden'>
                 <img className={`object-cover  transition-transform duration-700 h-full ${val ===false ? "-translate-X-[0%]":"-translate-X-[100%]"} w-full shrink-0`} src="https://images.unsplash.com/photo-1727500317780-77b225239bef?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1331" alt="" />
                 <img className={`object-cover transition-transform duration-700 h-full ${val ===false ? "-translate-X-[0%]":"-translate-X-[100%]"} w-full shrink-0`} src="https://images.unsplash.com/photo-1761839257658-23502c67f6d5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" alt="" />
                 <span onClick={()=>setval(!val)} className='transition-transform duration-700 h-8 w-8 rounded-full bg-[#dadada9b] flex items-center justify-center bottom-[-4%] absolute left-1/2 -translate-x-[50%] -translate-y-[50%]'> {val ? <FaArrowLeft />:<FaArrowRight />}</span>

            </div>


        </div>)
}

export default Project