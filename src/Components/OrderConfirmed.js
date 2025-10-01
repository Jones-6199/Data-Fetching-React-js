import React from 'react'
import { useNavigate } from 'react-router-dom'


export default function OrderConfirmed() {
    const navigate = useNavigate();
  return (
    <>
        <h1
        style={{
            color:'green',
            textAlign:'center'
        }}>Order Has Been Confirmed</h1>



        <button
        
        onClick={() => navigate('/home')}
        >Back Home Page</button>
        
        </>
  )
}
