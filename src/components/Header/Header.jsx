import React from 'react'
import { Link } from 'react-router-dom';
import './Header.scss'
import poisk from '../../assets/svg/poisk.svg'
import wishlist from '../../assets/svg/wishlist.svg'
import arava from '../../assets/svg/arava.svg'




function Header() {
  

  return ( 
    <header className="header" style={{ backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        
       <div className='header-top' style={{ backgroundColor: '#DB4444', padding: '8px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingLeft: '20px', paddingRight: '20px' }}>
<p style={{
    color:"#FAFAFA",
    margin: 0
}}>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!   <Link style={{color:"white", fontWeight: 'bold', textDecoration: 'underline' }}>ShopNow</Link></p>
<select style={{backgroundColor:"black",color:"#fff",border:"none"}} >
    <option value="kg">KGZ</option>
    <option value="kg">ENG</option>
    <option value="kg">RUS</option>
</select>
        </div> 
         <div className='nav' style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
<div className='nav-left' style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
    <Link to={"/"} style={{color:'#DB4444',fontSize:"24px",textDecoration:"none", fontWeight: 'bold' }}>Exclusive</Link>
    <div className='text01'>
    <ul style={{ display: 'flex', listStyle: 'none', gap: '20px' }}>
        <li>
            <Link to={"/"}  style={{color:"black", textDecoration: 'none' }}>Home</Link>
        </li>
        <li>
            <Link to={"/contact"} style={{color:"black",textDecoration:"none"}}>Contact</Link>
        </li>
        <li>
            <Link to={"/about"}style={{color:"black",textDecoration:"none"}}>About</Link>
        </li>
        
        
        <li>
            <Link to={"/signUp"}style={{color:"black",textDecoration:"none"}}>Sign Up</Link>
        </li>
          <li>
            <Link to={"/create"}style={{color:"black",textDecoration:"none"}}>Create</Link>
        </li>
        
        
    </ul>
    </div>
</div>
<div className='nav-right' style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
<div className='search' style={{ position: 'relative' }}>
    <input className='text' type="text" placeholder='What are you looking for?' style={{ padding: '8px 30px 8px 12px', border: '1px solid #ccc', borderRadius: '4px' }} />
    <img src={poisk} alt="" style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px' }} />
</div>
</div>

<div className='icons' style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
    <div >  < Link to={"/wish"}><img src={wishlist} alt="" style={{ width: '24px', height: '24px' }} /></ Link > </div>
     <div>  <Link to={"/arava"}><img src={arava} alt="" style={{ width: '24px', height: '24px' }} /></Link></div> 

</div>


             </div>
      
      <hr style={{ margin: 0 }} />
    </header>
    
    
  );
}

export default Header;