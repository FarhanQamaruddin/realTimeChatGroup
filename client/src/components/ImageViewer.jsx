import React, { useEffect } from "react";
import { CloseIcon } from "./icons";

const ImageViewer = ({ src, name, onClose }) => {
  // Close the viewer when the Escape key is pressed
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 pop-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 text-white">
          <p className="text-sm font-medium truncate">{name}</p>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={src}
              download={name}
              className="text-xs bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-full transition"
            >
              Download
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <img
          src={src}
          alt={name}
          className="max-h-[80vh] w-auto max-w-full mx-auto rounded-xl object-contain shadow-2xl"
        />
      </div>
    </div>
  );
};

export default ImageViewer;
