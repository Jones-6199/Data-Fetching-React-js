import React from 'react'
import { Link } from 'react-router-dom'
export default function Products() {
  return (
    <>


    <h1>Products</h1>   
 <div style={{
    textAlign:'center',
    
 }}>
       <label for='search' >Search</label>
       <input  type='text' placeholder='Search ...' id='search' />

<div>
        <Link to='/Products/Featues' > Features</Link>
        <br/>
        <Link to="/Products/News" >News</Link>
</div>


 </div>
    
    
    
    </>
  )
}
