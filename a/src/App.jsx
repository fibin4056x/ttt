import React from 'react'
import useCounter from './counter'

export default function App() {

  const {handle,handeled,state}=useCounter()
  return (
    <div>
      <h1>aaa</h1>
      <p>{state}</p>
      <button onClick={handle}>add</button>
      <button onClick={handeled}>dee</button>
    </div>
  )
}
