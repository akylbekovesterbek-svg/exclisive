import React from 'react'
import pult from "../../assets/img/pult.png"
import koz from "../../assets/svg/koz.svg"
import lik from "../../assets/svg/lik.svg"
import jyldyz from "../../assets/svg/jyldyz.svg"
import './ProductList.scss';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addWish } from '../../redux/Slis/WishSlice';

function ProductList({data}) {
     const dispatch = useDispatch() 
    return (
       
        <div className='wrapper'>
            <div className='igor'>
                <div className='vep'>
                    <div>
                        <Link to={"/magazin"}>
                        <img style={{ width: "172px", height: "152px", }} src={data.thumbnail} alt="" />
                        </Link> 
                        </div>
                    <div className='at' style={{
                        width: "34", height: "76px", gap: "8px", display: "flex", flexDirection: "column"
                    }}>
                        <div style={{ width: "34px", height: "34px",backgroundColor:"#fff",display:"flex" ,justifyContent:"center" ,alignItems:"center" ,borderRadius:"50%"}}>

                        <img style={{ width: "24px", height: "24px", backgroundColor:"#fff" }} src={koz} alt="" />
                        </div>
                        <div style={{ width: "34px", height: "34px",backgroundColor:"#fff",display:"flex" ,justifyContent:"center" ,alignItems:"center",borderRadius:"50%"  }}>

                        <img onClick={() =>dispatch(addWish(data))} style={{ width: "24px", height: "24px",backgroundColor:"#fff"  }} src={lik} alt="" />
                        </div>

                    </div>

                    <div className='button1' style={{ width: "56px", height: "26px", backgroundColor: "red", borderRadius: "4px", textAlign: "center", color: "#fff", border: "none" }}>-{data.stock}</div>

                 <Link><button  className='button'>Add To Cart</button> </Link>  

                </div>
                <div className='vep1'>
                    
                    <h4>{data.title}</h4>
                    <div className='mini'>
                        <p style={{color:"red"}}>${data.price}</p>
                        <p style={{color:"rgba(0, 0, 0, 0.54)",textDecoration:"line-through"}}>${data.price + (data.price * data.discountPercentage / 100).toFixed(2)}</p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <div>
                            <img src={jyldyz} alt="" /></div>
                        <div> <p>{data.rating}</p></div>
                    </div>


                </div>
            </div>
            
        </div>
    )
}

export default ProductList