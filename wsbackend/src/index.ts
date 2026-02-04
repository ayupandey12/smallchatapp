import express from "express"
import { WebSocketServer,WebSocket } from "ws";
const app=express();
const server=app.listen(8080)
const wss=new WebSocketServer({server})
wss.on('connection',(ws)=>{
    ws.on('error',console.error)
    ws.on('message',(data,isBinary)=>{
      wss.clients.forEach((client)=>{
        if(client.readyState===WebSocket.OPEN)
        {
            client.send(data,{binary:isBinary})
        }
      })
    })
    ws.send("ws server is open")
})
