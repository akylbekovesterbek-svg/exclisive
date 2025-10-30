import React, { useEffect } from 'react'
import Bannermain from '../components/Bannermain/Bannermain'
import Card from '../components/Card/Card'
import ProductSlice from '../components/ProductSlice/ProductSlice'
import { useSelector,useDispatch } from 'react-redux'
import { getPraduct } from '../redux/Thank/thank'

function Home() {

const{product, loading, error} = useSelector((state) => ({
  product: state.products.product,
  loading: state.products.loading,
  error: state.products.error
}))
const dispatch = useDispatch()

useEffect(() => {
  dispatch(getPraduct())
},[])

if (loading) {
  return <div style={{ padding: '20px', textAlign: 'center' }}>Loading products...</div>;
}

if (error) {
  return <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>Error: {error}</div>;
}

  return (
    <div>
        <Bannermain/>
        <Card/>
        <div style={{ padding: '20px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Featured Products</h2>
          <ProductSlice list={product || []}/>
        </div>
    </div>
  )
}

export default Home
