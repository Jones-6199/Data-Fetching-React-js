import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function OrderNotConfirmed() {
    const navigate = useNavigate()
  return (
    <>
    <h1 style={{
        color:'red',

    }}>Order has been not Confirmed</h1>



<button onClick={() => navigate('/home')}

>Back Home Page</button>
    </>
  )
}
