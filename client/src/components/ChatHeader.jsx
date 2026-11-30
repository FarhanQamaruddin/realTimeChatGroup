import React from "react";
import ThemeToggle from "./ThemeToggle";
import PaletteSwitcher from "./PaletteSwitcher";
import { MenuIcon } from "./icons";

const ChatHeader = ({ userName, typers = [], onMenuClick }) => {
  const typingText =
    typers.length === 1
      ? `${typers[0]} is typing`
      : `${typers.join(", ")} are typing`;

  return (
    <header className="glass-header flex items-center justify-between gap-3 px-3 sm:px-6 py-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open members"
          className="btn-icon md:hidden"
        >
          <MenuIcon />
        </button>

        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-own-2 text-white text-sm font-bold flex items-center justify-center shadow-sm shrink-0">
          GC
        </div>
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-ink leading-tight truncate">
            Group Chat
          </h2>
          {typers.length > 0 ? (
            <p className="text-xs text-accent flex items-center gap-1.5 truncate">
              {typingText}
              <span className="typing-dots">
                <span />
                <span />
                <span />
              </span>
            </p>
          ) : (
            <p className="text-xs text-muted">Active room</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <div className="hidden sm:flex items-center gap-2 bg-surface-2 border border-line px-3 py-1.5 rounded-full text-sm text-muted">
          <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
          <span>Logged in as</span>
          <span className="font-semibold text-ink truncate max-w-[8rem]">
            {userName}
          </span>
        </div>
        <PaletteSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
};

export default ChatHeader;
