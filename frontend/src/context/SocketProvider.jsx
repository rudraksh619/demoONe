import React, { useMemo } from "react";
import { io } from "socket.io-client";
import { SocketContext } from "./socketcontext";

export const SocketProvider = (props) => {
  const socket = useMemo(() => {
    return io("http://localhost:8000");
  }, []);

  

  return (
    <SocketContext.Provider value={socket}>
      {props.children}
    </SocketContext.Provider>
  );
};
