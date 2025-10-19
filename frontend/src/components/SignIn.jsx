import React, { useContext, useState } from "react";
import toast, { Toaster } from 'react-hot-toast';
import axios from "axios";

import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/usecontext";


const SignIn = () => {
  
  const navigate = useNavigate();
  const{setuser} = useContext(UserContext);
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/user/signin", {
        email: email,
        password: password,
      });
     const  user_data = response.data;
     console.log("user_data is " , user_data);
    setuser(user_data.user);
     localStorage.setItem("user" , (JSON.stringify(user_data)));
      toast.success("logined succefuully")
      navigate("/")
    } catch (err) {
      toast.error("Invalid Credentials")
      console.log(err);
      navigate("/signin");
    }
  };
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  return (
    <div id="auth_div">
      <form id="auth-form" onSubmit={handleSubmit}>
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
        <button>Login</button>
      </form>
      <Link to= "/signup">SignUp</Link>
    </div>
  );
};

export default SignIn;
