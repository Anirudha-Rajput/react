

import React, { useState } from 'react'
import Project from './Components/Project'

const App = () => {
  const [val, setVal] = useState({ name: "anni", isbanned: false })
  const [arr, setArr] = useState([1, 2, 3, 4, 5])

  return (
    // <div>
    //   <h1> name:{val.name}</h1>
    //   <h1> isbanned:{val.isbanned.toString()}</h1>
    //   <button className={`px-3 py-1 ${val.isbanned ? "bg-blue-400" : "bg-red-400"} rounded-full`} onClick={() => { setVal((elem) => ({ ...elem, isbanned: !elem.isbanned })) }}>change</button>
    //   <hr />
    //   {arr.map((elem) => <h1>{elem}</h1>)}
    //   <button onClick={() => setArr(() => arr.filter((item, index) => index != arr.length - 1))}>remove</button>
    // </div>
    <Project/>
  )
}

export default App;