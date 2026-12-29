import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import ActivityLog from '../models/ActivityLog.js';

const connections=new Map();

export function initializeSocket(io){
  io.use(async(socket,next)=>{
    try{
      const token=socket.handshake.auth?.token;
      if(!token)return next(new Error('Authentication required'));
      const payload=jwt.verify(token,process.env.JWT_SECRET);
      const user=await User.findOne({_id:payload.sub,active:true}).lean();
      if(!user)return next(new Error('Inactive or unknown user'));
      socket.user={id:String(user._id),username:user.username,fullName:user.fullName};
      next();
    }catch(error){next(new Error('Invalid or expired authentication'))}
  });
  io.on('connection',socket=>{
    const id=socket.user.id;
    connections.set(socket.id,{id,username:socket.user.username});
    global.onlineUsers=[...new Map([...connections.values()].map(u=>[u.id,u])).values()];
    io.emit('user:online',global.onlineUsers);
    socket.on('disconnect',async()=>{
      connections.delete(socket.id);
      const remaining=[...connections.values()].some(u=>u.id===id);
      global.onlineUsers=[...new Map([...connections.values()].map(u=>[u.id,u])).values()];
      if(!remaining){
        await ActivityLog.create({userId:id,username:socket.user.username,action:'SOCKET_DISCONNECT',result:'OFFLINE'}).catch(()=>{});
        io.emit('user:offline',{id,username:socket.user.username,onlineUsers:global.onlineUsers});
      }
    });
  });
}
