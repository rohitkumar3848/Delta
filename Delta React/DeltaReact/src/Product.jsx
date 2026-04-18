import React from 'react'
import './Product.css'

export default function Product({title,price,features}) {
  function handleClick(){
      console.log("Button Clicked");
  }
  function handleMouseOver(){
    console.log("Mouse Over");
}
  return (
    <div className='Product'>
        <h2>Product Title :{title}</h2>
        <h2 onMouseOver={handleMouseOver}>Product Description : {price}</h2>
        <button onClick={handleClick}>Buy</button>
    </div>
  )
}
