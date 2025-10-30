import React from 'react'
import Card from '../Card/Card'
import ProductList from '../ProductList/ProductList'
import "./ProductSlice.scss"

function ProductSlice({list}) {
  return (
    <div className='row'>
      <div className='productSlice' style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
             {
      list.slice(0, 4).map((item) =>(
<ProductList key={item.id} data={item} />
      ))
      
      }
      </div>
 
    </div>
  )
}

export default ProductSlice

