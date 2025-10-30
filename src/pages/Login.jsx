import React,{useState} from 'react'
import Banner from '../components/banner/Banner'
import { auth } from '../rirebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { Link } from 'react-router-dom'

function Login() {
   const [login, setLogin] = useState("")
    const [password, setPassword] = useState("")
  
  
  
    async function loginUser() {
      try {
        const res = await  signInWithEmailAndPassword (auth, login, password)
        console.log(res);
        // Handle successful login (e.g., redirect user)
      } catch (error) {
        console.log(error);
        // Handle login error (e.g., show error message)
      }
    }
  
  return (
    <div>
<br />
<hr />
<br />
<br />

    <div style={{display:"flex", justifyContent:"space-start",gap:"124px"}}>
      <div>  <Banner/></div>

      <div style={{width:"371px",height:"326px",border:"none",marginTop:"180px",gap:"10px"}}>
<div style={{width:"345px", height:"78px",gap:"24px"}} >
  <h1 style={{fontSize:"36px"}}>Log in to Exclusive</h1>
  <br />
  <h5 style={{fontSize:"16px"}}>Enter your details below</h5>
  
</div>
<br />
<div  style={{width:"370px",height:"104px", display:"flex", flexDirection:"column", justifyContent:"space-around", alignItems:"center", }} >
<input  value={login}
              onChange={(e) => setLogin(e.target.value)}
               style={{width:"100%",border:"none",borderBottom:"2px solid #ccc"}} type="text" placeholder='Email or Phone Number'  />
<br />
<input value={password}
              onChange={(e) => setPassword(e.target.value)} 
              style={{width:"100%",border:"none",borderBottom:"2px solid #ccc",}} type="password" placeholder='Password' />

</div>
<br />
<br />
<br />

<div style={{
  width:"371px",height:"56px",display:"flex", justifyContent:"space-between",alignItems:"center", 
}}>
  <button onClick={loginUser} style={{width:"143px",height:"56px",borderRadius:"4px",backgroundColor:"red",color:"#fff",border:"none"}} > Log In</button>
  
  <div style={{display:"flex", justifyContent:"space-between", width:"100%"}}>
  <h4 style={{color:"#DB4444"}}>Forget Password?</h4>
  <h4>Don't have an account? <Link to="/signUp" style={{color:"#DB4444", textDecoration:"none"}}>Sign Up</Link></h4>
</div>

</div>




      </div>
     
            
    </div>
    </div>
  )
}

export default Login
