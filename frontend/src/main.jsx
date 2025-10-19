import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserProvider from './context/UserContext.jsx'
import { BrowserRouter } from 'react-router-dom'
import { SocketProvider } from './context/SocketProvider.jsx'

createRoot(document.getElementById('root')).render(

 
  <UserProvider>
    <SocketProvider>
      <App/>
    </SocketProvider>
      
    </UserProvider>
 
   
   
    
 
)
