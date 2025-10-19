import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast';
import axios from 'axios';

const SearchPage = () => {
    const[friend_email , setfriend_email] = useState("");
   const navigate = useNavigate();
    const handleClick = async()=>{
      
        try {
            const response = await axios.post("http://localhost:8000/search/friend" , {
                email:friend_email
            })
            const friend = response.data?.username;
            
            if(friend){
                navigate(`/chat-page/${friend_email}`);
            }
            else{
                toast.error("User not found");
                setfriend_email("");
            }
        } catch (error) {
            if(error.status == 400){
                toast.error("user not found");
            }
            else{
                toast.error("soemthing went wrong plz try again later");
            }
            
        } 
    }
    console.log(friend_email);
  return (
    <div>
        <h1>Search your Friend</h1>
       <div id='selected_box'>
         <input type='email' placeholder='Enter Your Friend Email' 
        value={friend_email} onChange={(e)=>{setfriend_email(e.target.value)}}
        />
        <button onClick={handleClick}>Find Friend</button>
       </div>
        
        
     
    
    </div>
  )
}

export default SearchPage
