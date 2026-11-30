import React from "react";

const EMOJIS = [
  "😀", "😃", "😄", "😁", "😊", "😂", "🤣", "😍",
  "😘", "😎", "🤔", "😅", "😢", "😭", "😡", "🥳",
  "😴", "🙄", "👍", "👎", "👏", "🙏", "💪", "🙌",
  "👋", "🤝", "❤️", "🔥", "✨", "🎉", "💯", "✅",
  "❌", "⭐", "🌟", "☕", "🍕", "🌹", "🐶", "🐱",
  "🌙", "☀️", "🚀", "😇",
];

const EmojiPicker = ({ onSelect }) => {
  return (
    <div className="pop-in absolute bottom-full left-0 mb-2 z-20 w-64 bg-surface border border-line rounded-2xl shadow-float p-2">
      <div className="grid grid-cols-8 gap-0.5 max-h-48 overflow-y-auto no-scrollbar">
        {EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => onSelect(emoji)}
            className="w-7 h-7 text-lg rounded-md hover:bg-surface-2 flex items-center justify-center transition"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
};

export default EmojiPicker;
