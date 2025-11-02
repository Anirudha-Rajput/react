import React, { useRef } from 'react'

const App = () => {
  const name = useRef(null)
  const age = useRef(null)
  const email = useRef(null)
  const handleSubmit = (event) => {
    event.preventDefault()
    console.log(name.current.value)
    console.log(age.current.value)
    console.log(email.current.value)
  }
  return (
    <div className='bg-gray-300  w-full h-screen '>

      <form action="" onSubmit={handleSubmit}>

        <input ref={name} type="text" placeholder='name' />
        <br />
        <input ref={age} type="text" placeholder='age' />
        <br />
        <input ref={email} type="text" placeholder='email' />
        <br />
        <input type="submit" />
      </form>
    </div>
  )
}

export default App