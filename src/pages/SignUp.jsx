import React, { useState } from 'react'
import Banner from '../components/banner/Banner'
import '../components/banner/Banner.scss'
import mini from '../assets/svg/mini.svg'
import { auth } from '../rirebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';


function SignUp() {
  const [login, setLogin] = useState("")
  const [password, setPassword] = useState("")




  async function createUser() {
    try {
      const res = await createUserWithEmailAndPassword(auth, login, password)
      console.log(res);
      if(res) {
        toast.success("User was created successfully!")
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message || "Failed to create user");
    }
  }


  return (
    <div >
      <br />
      <hr />
      <br />
      <br />
      <div className='wrapper' >

        <div> <Banner /></div>

        <div style={{ width: "371px", height: "530px", border: "none ", marginTop: "90px", }}>
          <div style={{ width: "339", height: "78px", }}>
            <h1>Create an account</h1>
            <br />
            <p>Enter your details below</p>
          </div>
          <br />

          <div style={{ width: "370px", height: "176px", display: "flex", flexDirection: "column", justifyContent: "space-around", alignItems: "center", }}>
            <input type="text" placeholder='Name' style={{ width: "100%", border: "none", fontSize: "16px", borderBottom: "2px solid #ccc" }} />

            <input value={login}
              onChange={(e) => setLogin(e.target.value)}
              type="text" placeholder='Email or Phone Number' style={{ width: "100%", border: "none", fontSize: "16px", borderBottom: "2px solid #ccc" }} />


            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password" placeholder='Password' style={{ width: "100%", border: "none", fontSize: "16px", borderBottom: "2px solid #ccc" }} />
          </div>

          <br />
          <br />
          <div  >
            <button onClick={createUser} style={{ width: "100%", height: "56px", textAlign: "center", backgroundColor: "red", borderRadius: "4px" }}>Create Account</button>
            <br />
            <br />
            <div style={{ width: "100%", height: "56px", textAlign: "center", border: "1px solid black", borderRadius: "4px", display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", marginTop: "20px", cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", }}>
                <img src={mini} alt="" />
                <p>Sign up with Google</p>
              </div>

            </div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", marginTop: "20px", cursor: "pointer", width: "100%", height: "56px", textAlign: "center", }}>

              <h4>Already have account? <Link to="/login" style={{ color: "black", textDecoration: "none" }}>Log in</Link></h4>

            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default SignUp
