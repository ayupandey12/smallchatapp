import { useState,useEffect } from 'react'
import './App.css'

function App() {
  const [socket,setsocket]=useState<null|WebSocket>(null)
  const [message,setmessage]=useState<string>("")
  const [recievedmes,setrecievedmes]=useState<string>("")
  useEffect(() => {
   const socket=new WebSocket("ws://localhost:8080")
   socket.onopen=()=>{
    console.log("connected")
    setsocket(socket)
   }
   socket.onmessage=(message)=>{
    setrecievedmes(message.data)
   }
    return () => {
      socket.close();
    }
  }, [])
  
  return (
    <>
      <input type="text" value={message} onChange={(e)=>{setmessage(e.target.value)}} />
      <button onClick={()=>{socket?.send(message)}}>send message</button>
      {recievedmes}
    </>
  )
}

export default App
