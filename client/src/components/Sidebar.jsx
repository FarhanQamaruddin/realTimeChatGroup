import React from "react";
import Avatar from "./Avatar";
import { CloseIcon } from "./icons";

const Sidebar = ({ members, typers = [], userName, isOpen, onClose }) => {
  const count = members.length;

  return (
    <>
      {/* Dark overlay on mobile, shown when the drawer is open */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/40 md:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 max-w-[85%] flex-col bg-surface border-r border-line shadow-float transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:static md:z-auto md:bg-surface/95 md:max-w-none md:translate-x-0 md:shrink-0 md:rounded-3xl md:border md:shadow-float`}
      >
        <div className="p-4">
          <div className="room-banner rounded-2xl bg-gradient-to-br from-brand to-own-2 p-4 text-white">
            <p className="text-[11px] uppercase tracking-wider text-white/70">Room</p>
            <p className="text-lg font-semibold mt-0.5">Group Chat</p>
            <p className="mt-3 flex items-center gap-2 text-xs text-white/85">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              {count} {count === 1 ? "member" : "members"} in this room
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between px-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Members
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close members"
            className="btn-icon w-8 h-8 md:hidden"
          >
            <CloseIcon />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto thin-scrollbar px-2 py-2 space-y-1">
          {members.map((name) => {
            const isMe = name === userName;
            const isTyping = typers.includes(name);

            return (
              <li
                key={name}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-surface-2"
              >
                <Avatar name={name} size="md" online />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-sm font-medium text-ink truncate">
                    <span className="truncate">{name}</span>
                    {isMe && (
                      <span className="shrink-0 rounded-full bg-brand-soft px-1.5 py-0.5 text-[10px] font-semibold text-accent">
                        You
                      </span>
                    )}
                  </p>
                  <p className={`text-xs ${isTyping ? "text-accent" : "text-muted"}`}>
                    {isTyping ? "typing..." : "Online"}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
