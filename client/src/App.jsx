import React, { useState, useEffect } from 'react';
import JoinScreen from './components/JoinScreen';
import ChatScreen from './components/ChatScreen';
import AnimatedBackground from './components/AnimatedBackground';
import socket from './webSocket';

const App = () => {
  const [userName, setUsername] = useState('');

  useEffect(() => {
    const handleConnect = () => {
      console.log('Connected to server:', socket.id);
    };
    const handleRoomNotice = (joinedUser) => {
      console.log(`${joinedUser} joined to group!`);
    };

    socket.on('connect', handleConnect);
    socket.on("roomNotice", handleRoomNotice);
    return () => {
      socket.off('connect', handleConnect);
      socket.off("roomNotice", handleRoomNotice);
    };
  }, []);

  return (
    <div className="relative h-dvh w-full overflow-hidden">
      <AnimatedBackground />
      {userName === '' ? (
        <JoinScreen onJoin={setUsername} />
      ) : (
        <ChatScreen userName={userName} />
      )}
    </div>
  );
};

export default App;
