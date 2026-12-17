import React, { useState, useEffect, useRef } from "react";
import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageList from "./MessageList";
import Sidebar from "./Sidebar";
import socket from "../webSocket";

const ChatScreen = ({ userName }) => {
  const [messages, setMessages] = useState([]);
  const [typers, setTypers] = useState([]);
  const [members, setMembers] = useState([userName]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // text may be empty when only a file is sent; attachment is null for text-only messages
  const handleSendMessage = (text, attachment = null) => {
    const newMsg = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      sender: userName,
      text,
      attachment,
      ts: Date.now(),
    };

    socket.emit("chatMessage", newMsg);
    setMessages((prev) => [...prev, newMsg]);
  };

  useEffect(() => {
    // Add a name to the members list only once
    const addMember = (name) => {
      if (!name) return;
      setMembers((prev) => (prev.includes(name) ? prev : [...prev, name]));
    };

    // Full list from the server, if the server sends one
    const handleUsersList = (list) => {
      if (!Array.isArray(list)) return;
      setMembers(Array.from(new Set([userName, ...list])));
    };

    const handleRoomNotice = (joinedUser) => {
      addMember(joinedUser);
    };

    const handleReceiveMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
      addMember(msg.sender);
    };

    const handleTyping = (typerName) => {
      setTypers((prev) => (prev.includes(typerName) ? prev : [...prev, typerName]));
      addMember(typerName);
    };

    const handleStopTyping = (typerName) => {
      setTypers((prev) => prev.filter((name) => name !== typerName));
    };

    socket.on("usersList", handleUsersList);
    socket.on("roomNotice", handleRoomNotice);
    socket.on("chatMessage", handleReceiveMessage);
    socket.on("typing", handleTyping);
    socket.on("stopTyping", handleStopTyping);

    return () => {
      socket.off("usersList", handleUsersList);
      socket.off("roomNotice", handleRoomNotice);
      socket.off("chatMessage", handleReceiveMessage);
      socket.off("typing", handleTyping);
      socket.off("stopTyping", handleStopTyping);
    };
  }, [userName]);

  return (
    <div className="h-dvh w-full flex overflow-hidden md:p-4 md:gap-4">
      <Sidebar
        members={members}
        typers={typers}
        userName={userName}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-surface md:bg-surface/95 md:rounded-3xl md:shadow-float md:border md:border-line overflow-hidden">
        <div className="shrink-0">
          <ChatHeader
            userName={userName}
            typers={typers}
            onMenuClick={() => setSidebarOpen(true)}
          />
        </div>

        <main className="chat-canvas flex-1 min-h-0 overflow-y-auto thin-scrollbar px-3 sm:px-6 py-4">
          <MessageList messages={messages} userName={userName} />
          <div ref={bottomRef} />
        </main>

        <div className="shrink-0">
          <MessageInput onSendMessage={handleSendMessage} userName={userName} />
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;
