import React, { useState } from "react";
import socket from "../webSocket";
import ThemeToggle from "./ThemeToggle";
import PaletteSwitcher from "./PaletteSwitcher";

const JoinScreen = ({ onJoin }) => {
  const [name, setName] = useState("");

  const handleJoin = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    socket.emit("joinRoom", trimmedName);
    onJoin(trimmedName);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <PaletteSwitcher />
        <ThemeToggle />
      </div>

      <div className="card p-8 w-full max-w-sm shadow-float">
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand to-own-2 text-white font-bold flex items-center justify-center shadow-md mb-3">
            GC
          </div>
          <h1 className="text-2xl font-bold text-ink">Join Chat</h1>
          <p className="text-sm text-muted mt-1">Enter your name to join the group</p>
        </div>
        <input
          id="username"
          type="text"
          placeholder="enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleJoin();
          }}
          className="w-full bg-surface-2 border border-line text-ink placeholder:text-muted rounded-lg px-3.5 py-2.5 mb-4 text-sm focus:outline-none focus:bg-surface focus:border-brand focus:ring-4 focus:ring-brand/15 transition"
        />

        <button
          type="button"
          onClick={handleJoin}
          disabled={!name.trim()}
          className="btn-primary w-full rounded-lg py-2.5 active:scale-[0.98]"
        >
          Join Chat
        </button>
      </div>
    </div>
  );
};

export default JoinScreen;
