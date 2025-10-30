import React from 'react'
import WishCard from '../components/WishCard/WishCard'
import "./Wishlist.scss"
import { useSelector } from 'react-redux'
function Wishlist() {
    const {items} = useSelector((state) => state.Wishlist)

    console.log(items);
    
  return (
    <div>
      <div className='wishList'>
          {
items?.map((item)=>(
 <WishCard key={item.id} card={item}/>
))
       
        }
      </div>
    </div>
  )
}

export default Wishlist
