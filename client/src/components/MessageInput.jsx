import React, { useState, useEffect, useRef } from "react";
import socket from "../webSocket";
import EmojiPicker from "./EmojiPicker";
import AttachmentPreview from "./AttachmentPreview";
import { SmileIcon, PaperclipIcon } from "./icons";
import {
  ACCEPT_ATTR,
  validateFile,
  readFileAsDataUrl,
  isImageName,
} from "../utils/attachments";

const MessageInput = ({ onSendMessage, userName }) => {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [showEmoji, setShowEmoji] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const emojiWrapRef = useRef(null);
  // Remembers where the cursor is, so emojis go in at that spot
  const selectionRef = useRef({ start: 0, end: 0 });

  // Typing indicator
  useEffect(() => {
    if (!userName) return;

    if (text.trim()) {
      socket.emit("typing", userName);
    } else {
      socket.emit("stopTyping", userName);
    }
  }, [text, userName]);

  // Thumbnail for selected images. The temporary URL is freed when the file changes.
  useEffect(() => {
    if (!file || !isImageName(file.name)) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Hide the error message after 4 seconds
  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(""), 4000);
    return () => clearTimeout(timer);
  }, [error]);

  // Close the emoji picker when the user clicks outside it
  useEffect(() => {
    if (!showEmoji) return;
    const handleClickOutside = (e) => {
      if (emojiWrapRef.current && !emojiWrapRef.current.contains(e.target)) {
        setShowEmoji(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showEmoji]);

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    e.target.value = ""; // lets the user pick the same file again later
    if (!selected) return;

    const problem = validateFile(selected);
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    setFile(selected);
  };

  const insertEmoji = (emoji) => {
    const { start, end } = selectionRef.current;
    const safeStart = Math.min(start, text.length);
    const safeEnd = Math.min(end, text.length);
    const next = text.slice(0, safeStart) + emoji + text.slice(safeEnd);
    const cursor = safeStart + emoji.length;

    setText(next);
    selectionRef.current = { start: cursor, end: cursor };

    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(cursor, cursor);
      }
    });
  };

  const handleSend = async () => {
    if (isSending) return;

    const trimmed = text.trim();
    if (!trimmed && !file) return;

    let attachment = null;
    if (file) {
      setIsSending(true);
      try {
        attachment = {
          name: file.name,
          type: file.type,
          size: file.size,
          dataUrl: await readFileAsDataUrl(file),
        };
      } catch {
        setError("Could not read this file. Please try again.");
        setIsSending(false);
        return;
      }
    }

    onSendMessage(trimmed, attachment);

    setText("");
    setFile(null);
    setShowEmoji(false);
    setIsSending(false);
    selectionRef.current = { start: 0, end: 0 };
  };

  const canSend = !isSending && (text.trim() !== "" || file !== null);

  return (
    <div className="bg-surface border-t border-line px-4 py-3">
      {error && (
        <div
          role="alert"
          className="pop-in mb-2 flex items-start justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss"
            className="opacity-70 hover:opacity-100 leading-none"
          >
            ×
          </button>
        </div>
      )}

      {file && (
        <AttachmentPreview
          file={file}
          previewUrl={previewUrl}
          onRemove={() => setFile(null)}
        />
      )}

      <div className="flex items-end gap-2">
        {/* Emoji button and its popover */}
        <div ref={emojiWrapRef} className="relative shrink-0">
          {showEmoji && <EmojiPicker onSelect={insertEmoji} />}
          <button
            type="button"
            title="Add emoji"
            aria-label="Add emoji"
            onClick={() => setShowEmoji((v) => !v)}
            className={`btn-icon ${showEmoji ? "bg-brand-soft text-accent" : ""}`}
          >
            <SmileIcon />
          </button>
        </div>

        {/* Attachment button */}
        <button
          type="button"
          title="Attach file"
          aria-label="Attach file"
          onClick={() => fileInputRef.current?.click()}
          className="btn-icon"
        >
          <PaperclipIcon />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPT_ATTR}
          onChange={handleFileChange}
          className="hidden"
        />

        <textarea
          ref={textareaRef}
          placeholder="Type a message..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            selectionRef.current = {
              start: e.target.selectionStart,
              end: e.target.selectionEnd,
            };
          }}
          onSelect={(e) => {
            selectionRef.current = {
              start: e.target.selectionStart,
              end: e.target.selectionEnd,
            };
          }}
          onKeyDown={(e) => {
            // Enter sends; Shift+Enter adds a new line
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          rows={1}
          className="flex-1 min-w-0 bg-surface-2 text-ink placeholder:text-muted text-sm rounded-2xl px-4 py-2.5 border border-line focus:outline-none focus:bg-surface focus:border-brand focus:ring-4 focus:ring-brand/15 transition resize-none max-h-32"
        />

        <button
          type="button"
          onClick={handleSend}
          disabled={!canSend}
          className="btn-primary cursor-pointer"
        >
          {isSending ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
