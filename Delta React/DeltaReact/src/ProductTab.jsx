import React from 'react'
import Product from'./Product'

export default function ProductTab() {
    let options=['FastChargering','hi-tech','durable'];
  return (
    <div>
        <Product title="phone" price={14000} features={options} />
        <Product title="laptop" price={50000}/>
        <Product title="bag" price={1000}/>
    </div>
  )
}
