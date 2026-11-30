import React from "react";
import { avatarColor, getInitials } from "../utils/theme";

const SIZES = {
  sm: "w-7 h-7 text-[11px]",
  md: "w-9 h-9 text-xs",
  lg: "w-10 h-10 text-sm",
};

const Avatar = ({ name, size = "md", online = false }) => {
  return (
    <div className="relative shrink-0">
      <div
        className={`${SIZES[size]} rounded-full flex items-center justify-center font-semibold text-white shadow-sm`}
        style={{ background: avatarColor(name) }}
      >
        {getInitials(name)}
      </div>
      {online && (
        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-brand ring-2 ring-surface" />
      )}
    </div>
  );
};

export default Avatar;
