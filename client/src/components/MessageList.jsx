import React from "react";
import Message from "./Message";

const MessageList = ({ messages, userName }) => {
  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-4">
        <div className="card px-6 py-5 max-w-sm">
          <p className="text-sm font-semibold text-ink">No messages yet</p>
          <p className="text-xs text-muted mt-1">
            Start the conversation by sending the first message below.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 pb-1">
      {messages.map((msg) => (
        <Message key={msg.id} message={msg} currentUser={userName} />
      ))}
    </div>
  );
};

export default MessageList;
