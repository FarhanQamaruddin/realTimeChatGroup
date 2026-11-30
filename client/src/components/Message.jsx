import React, { useState } from "react";
import ImageViewer from "./ImageViewer";
import Avatar from "./Avatar";
import { FileIcon } from "./icons";
import { formatFileSize, isImageName } from "../utils/attachments";

const Message = ({ message, currentUser }) => {
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const isOwnMessage = message.sender === currentUser;
  const attachment = message.attachment;

  // Show as a photo only if the name is an image type and the data really is an image
  const isImage = Boolean(
    attachment &&
      isImageName(attachment.name) &&
      attachment.dataUrl?.startsWith("data:image/")
  );

  function formatTime(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  return (
    <div className={`flex items-end gap-2 ${isOwnMessage ? "justify-end" : "justify-start"}`}>
      {!isOwnMessage && <Avatar name={message.sender} size="sm" />}

      <div
        className={`bubble w-fit max-w-[72%] sm:max-w-md ${
          isOwnMessage ? "bubble-own" : "bubble-other"
        }`}
      >
        {/* Main content: photo / file / text */}
        <div className="space-y-2">
          {isImage && (
            <button
              type="button"
              onClick={() => setIsViewerOpen(true)}
              className="media-zoom block max-w-full cursor-zoom-in"
            >
              <img
                src={attachment.dataUrl}
                alt={attachment.name}
                loading="lazy"
                className="block max-h-64 max-w-full w-auto h-auto object-cover"
              />
            </button>
          )}

          {attachment && !isImage && (
            <a
              href={attachment.dataUrl}
              download={attachment.name}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 border transition ${
                isOwnMessage
                  ? "bg-white/15 border-white/20 hover:bg-white/25 text-white"
                  : "bg-surface-2 border-line hover:bg-brand-soft text-ink"
              }`}
            >
              <span
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  isOwnMessage ? "bg-white/20" : "bg-brand-soft text-accent"
                }`}
              >
                <FileIcon className="w-5 h-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium truncate max-w-[12rem]">
                  {attachment.name}
                </span>
                <span
                  className={`block text-[11px] ${
                    isOwnMessage ? "text-white/75" : "text-muted"
                  }`}
                >
                  {formatFileSize(attachment.size)} · Download
                </span>
              </span>
            </a>
          )}

          {message.text && (
            <p className="text-sm leading-snug break-words whitespace-pre-wrap">
              {message.text}
            </p>
          )}
        </div>

        {/* Sender name and time, below the content */}
        <div
          className={`flex items-center gap-3 text-[11px] leading-tight mt-1.5 ${
            isOwnMessage ? "justify-end text-white/80" : "justify-between text-muted"
          }`}
        >
          <span className="font-semibold">
            {isOwnMessage ? "You" : message.sender}
          </span>
          <span className={`text-[10px] shrink-0 ${isOwnMessage ? "text-white/70" : "text-muted/70"}`}>
            {formatTime(message.ts)}
          </span>
        </div>
      </div>

      {isImage && isViewerOpen && (
        <ImageViewer
          src={attachment.dataUrl}
          name={attachment.name}
          onClose={() => setIsViewerOpen(false)}
        />
      )}
    </div>
  );
};

export default React.memo(Message);
