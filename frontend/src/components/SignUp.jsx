import React, { useState } from "react";
import toast, { Toaster } from 'react-hot-toast';
import axios from "axios";

import { Link, useNavigate } from "react-router-dom";
const SignUp = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/user/signup", {
        email: email,
        password: password,
        username : username
      });
      console.log(response.data );
      
      toast.success("account created  succefuully")
      navigate("/")
    } catch (err) {
      toast.error("Email already exist")
      console.log(err);
      navigate("/signup");
    }
  };
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [username , setusername] = useState("");
  return (
    <div id="auth_div">
      <form id="auth-form" onSubmit={handleSubmit}>

        <label htmlFor="">UserName</label>
        <input type="text" placeholder="rudr" value={username} 
        onChange={(e)=>{setusername(e.target.value)}}
        />
        <br />
        <label> Email </label>
        <input
          type="email"
          value={email}
          name="email"
          placeholder="Enter your email"
          onChange={(e) => setemail(e.target.value)}
        />
        <br />
        
        <label htmlFor="">Password</label>
        <input
          type="password"
          
          name="password"
          placeholder="enter your password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />
        <br />
        <button>Sign Up</button>
      </form>
      <Link to= "/signin">SignIn</Link>
    </div>
  );
};

export default SignUp;
