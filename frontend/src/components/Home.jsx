import React, { useContext, useEffect } from 'react'
import { UserContext } from '../context/usecontext'
import { Link, useNavigate } from 'react-router-dom'
import { SocketProvider } from '../context/SocketProvider';
import { SocketContext } from '../context/socketcontext';

const Home = () => {

   
//    const user = JSON.parse(localStorage.getItem("user"));
   const {user} = useContext(UserContext);
    const navigate = useNavigate();
   
    useEffect(()=>{
        if(!user){
            navigate("/signin");
        }
    },[user , navigate])

console.log(user);
const socket = useContext(SocketContext);
socket.on("connection");
  return (
    <div>
         <h1>Got to search Page and start your start chat</h1>
         <Link to= "/search-page">Search Page </Link>
    </div>
  )

}

export default Home
