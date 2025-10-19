import React, { useContext, useEffect, useState } from "react";
import { SocketContext } from "../context/socketcontext";
import { UserContext } from "../context/usecontext";
import { useParams } from "react-router-dom";
import axios from "axios"

const ChatPage = () => {
  const socket = useContext(SocketContext);
  const { id } = useParams();

  console.log("receiver email", id);
  const [message, setmessage] = useState("");
  const { user } = useContext(UserContext);
  console.log("user info is ", user.email);
 
  const [allmessages, setallmessages] = useState([]);
  const key = user.email + "_" + id;
  const handleClick = async () => {
    socket.emit("send-message", {
      user_message: message,
      receiver_mail: id,
    });
    await axios.patch("http://localhost:8000/store/message" , {
      sender : key,
      chat : {
        sender : user.email,
        message : message , 
       
      }
    })
    setallmessages(prev => [...prev ,  {
      sender : user.email,
      message : message
    }
     ])
  };

  useEffect(() => {
    const handlereceivedmessage = async (data) => {
    await axios.patch("http://localhost:8000/store/message" , {
        key : key,
        chat : {
          sender : id,
          message : data
        }
      });
    setallmessages(prev => [...prev ,  {
      sender : id,
      message : data
    }
     ])
      // console.log(receivedMessage);
    };

    socket.on("received-message", handlereceivedmessage);

    return () => socket.off("received-message", handlereceivedmessage);
  }, [socket]);

  useEffect(() => {
    const handlesubmittedsocket = () => {
      socket.emit("mapped-user", { email_id: user.email });
    };
    handlesubmittedsocket();
  }, [socket]);


  useEffect(()=>{
    const getmessage = async ()=>{

      try {
       const res =  await axios.post("http://localhost:8000/store/" , {key});
       setallmessages(res?.data?.conversation || []);
      } catch (error) {
        console.log("having some error" , error);
      }
       
    }
    getmessage();
    
  },[key]) 



  return (
    <div className="container">
      <section className="left-section">
        <input
        type="text"
        name="email"
        value={message}
        onChange={(e) => setmessage(e.target.value)}
        placeholder="Plz enter your ewmail"
      />
      <button onClick={handleClick}>send Mesage</button>
      </section>


      <section className="right-section">
        {allmessages?.map((message)=>{
         
         return <li>{message.message}</li>
        })}
      </section>
    </div>
  );
};

export default ChatPage;
