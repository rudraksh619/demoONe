import React, { useState } from 'react'
 
import { UserContext } from './usecontext.js';


const UserProvider =  (props) => {

const[user,setuser] = useState(()=>{
  const stored_data = JSON.parse(localStorage.getItem("user"));
  return (stored_data) ? stored_data.user : null;
})

  return (
    
  <UserContext.Provider value={{user,setuser}}>
    {props.children}
  </UserContext.Provider>
    
  )
}

export default UserProvider
