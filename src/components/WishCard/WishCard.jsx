import React from 'react'

import delat from  "../../assets/svg/delat.svg"
import { useDispatch } from 'react-redux'
import {removeWish} from '../../redux/Slis/WishSlice'



import "./WishCard.scss"

function WishCard( {card}) {
    const dispatch = useDispatch()
  return (
    
        
    <div className='igor'>
                    <div className='vep'>
                        <div><img style={{ width: "172px", height: "152px", }} src={card.
thumbnail
} alt="" /></div>
                        <div className='at' style={{
                            width: "34", height: "76px", gap: "8px", display: "flex", flexDirection: "column"
                        }}>
                           
                            <img  onClick={() => dispatch(removeWish(card.id))}   style={{ width: "34px", height: "34px" }} src={delat} alt="" />
                            
                            
    
                        </div>
    
                        <div className='button1' style={{ width: "56px", height: "26px", backgroundColor: "red", borderRadius: "4px", textAlign: "center", color: "#fff", border: "none" }}>-35%</div>
    
                       <button  className='button'>
                        <img src="" alt="" />
                        Add To Cart</button> 
    
                    </div>
                    <div className='vep1'>
                        
                        <h5>{card.title}</h5>
                        <div className='mini'>
                            <p style={{color:"red"}}>${card.price}</p>
                            <p style={{color:"rgba(0, 0, 0, 0.54)",textDecoration:"line-through"}}>${card.price + (card.price * card.discountPercentage / 100).toFixed(2)}</p>
                        </div>
                        
    
    
                    </div>
                </div>
    
  )
}

export default WishCard
