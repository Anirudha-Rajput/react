import React, { useState } from 'react'
import Card from './components/Card'

const App = () => {
const jobs = [
  {
    company: "Amazon",
    logo: "https://www.pngplay.com/wp-content/uploads/3/Amazon-Logo-Transparent-PNG.png",
    title: "Senior UI/UX Designer",
    posted: "5 days ago",
    tags: ["Part-Time", "Senior Level"],
    salary: "$120/hr",
    location: "Mumbai, India",
    isSaved: false,
    isApply: false,
  },
  {
    company: "Google",
    logo: "https://www.vectorlogo.zone/logos/google/google-icon.svg",
    title: "Graphic Designer",
    posted: "30 days ago",
    tags: ["Part-Time", "Flexible Schedule"],
    salary: "$150–220k",
    location: "Kochi, India",
    isSaved: false,
    isApply: false,
  },
  {
    company: "Dribbble",
    logo: "https://imgs.search.brave.com/SXnvaS08IqGkneFkIK1_PBfVy_0snDSQLGBtFh0arBY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFnZXMuc2Vla2xvZ28uY29tL2xvZ28tcG5nLzI3LzMvZHJpYmJibGUtbG9nby1wbmdfc2Vla2xvZ28tMjczMDQzLnBuZw",
    title: "Senior Motion Designer",
    posted: "18 days ago",
    tags: ["Contract", "Remote"],
    salary: "$85/hr",
    location: "Chennai, India",
    isSaved: false,
    isApply: false,
  },
  {
    company: "Figma",
    logo: "https://www.pngall.com/wp-content/uploads/13/Figma-Logo-PNG-File.png",
    title: "UX Designer",
    posted: "5 days ago",
    tags: ["Full-Time", "In Office"],
    salary: "$200–250k",
    location: "Bangalore, India",
    isSaved: false,
    isApply: false,
  },
  {
    company: "Airbnb",
    logo: "https://imgs.search.brave.com/byRsQ58cE15m4reNmGmXB1LLipyi-Fueu_SSTRdZAIE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9uZXdzLmFpcmJuYi5jb20vd3AtY29udGVudC91cGxvYWRzL3NpdGVzLzQvMjAyMS8wNy8yMDIwX0p1bmVfMkJAMlguanBnP3c9NjE2",
    title: "Junior UI/UX Designer",
    posted: "5 days ago",
    tags: ["Contract", "Remote"],
    salary: "$100/hr",
    location: "Delhi, India",
    isSaved: false,
    isApply: false,
  },
  {
    company: "Apple",
    logo: "https://imgs.search.brave.com/G4fmcAaAootV6KfWEAS-LTVIEyfMC0tB3CXP9PU45Zs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4ucGl4YWJheS5jb20vcGhvdG8vMjAyMi8wOS8xOC8xOC80MC9hcHBsZS1sb2dvLTc0NjM3OTVfNjQwLnBuZw",
    title: "Graphic Designer",
    posted: "5 days ago",
    tags: ["Full-Time", "Flexible Schedule"],
    salary: "$85–120k",
    location: "Kerala, India",
    isSaved: true,
    isApply: false,
  },
];


 const [data,setData]= useState(jobs)

 const setApply = (applyIndex)=>{
        setData((previous)=> {
          return previous.map((item,index)=>{
            if(index === applyIndex){
              return {...item,isApply:!item.isApply}
            }
            return item
          })
        })
 }
 
 const setSaved = (saveIndex)=>{
  setData((previous)=>{

    return previous.map((item,index)=>{
      if(index ===saveIndex) return {...item,isSaved:!item.isSaved}
      return item
    })
  })
 }
  return (
    <div className='w-full  h-auto flex flex-wrap  gap-2 p-8 bg-blue-300'>
   
      {data.map((elem,idx)=>{
        return <Card data={elem} index={idx} saveHandler={setSaved} applyHandler={setApply}/>
      })}

      
    </div>
  )

}
export default App