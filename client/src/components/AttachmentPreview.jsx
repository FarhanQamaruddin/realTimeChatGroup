import React from "react";
import { FileIcon, CloseIcon } from "./icons";
import { formatFileSize } from "../utils/attachments";

const AttachmentPreview = ({ file, previewUrl, onRemove }) => {
  return (
    <div className="pop-in mb-2 flex items-center gap-3 bg-surface-2 border border-line rounded-xl p-2 pr-2.5">
      {previewUrl ? (
        <img
          src={previewUrl}
          alt={file.name}
          className="w-12 h-12 rounded-lg object-cover border border-line shrink-0"
        />
      ) : (
        <div className="w-12 h-12 rounded-lg bg-brand-soft text-accent flex items-center justify-center shrink-0">
          <FileIcon className="w-6 h-6" />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-ink truncate">{file.name}</p>
        <p className="text-xs text-muted">{formatFileSize(file.size)}</p>
      </div>

      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove attachment"
        className="btn-icon w-7 h-7"
      >
        <CloseIcon />
      </button>
    </div>
  );
};

export default AttachmentPreview;
