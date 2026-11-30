import React, { useState, useEffect, useRef } from "react";
import { PaletteIcon } from "./icons";
import { PALETTES, applyPalette, getSavedPalette } from "../utils/theme";

const PaletteSwitcher = ({ className = "" }) => {
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(getSavedPalette);
  const wrapRef = useRef(null);

  // Close the popover when clicking outside it
  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const choose = (id) => {
    applyPalette(id);
    setPalette(id);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        title="Color theme"
        aria-label="Change color theme"
        className={`btn-icon ${open ? "bg-brand-soft text-accent" : ""}`}
      >
        <PaletteIcon />
      </button>

      {open && (
        <div className="pop-in absolute right-0 top-full mt-2 z-50 w-64 card p-3 shadow-float">
          <p className="text-xs font-semibold text-muted px-1 mb-2">Color theme</p>
          <div className="grid grid-cols-2 gap-2">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => choose(p.id)}
                className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 text-sm text-ink transition ${
                  palette === p.id
                    ? "border-brand bg-brand-soft"
                    : "border-line hover:bg-surface-2"
                }`}
              >
                <span
                  className="w-5 h-5 rounded-full shadow-sm ring-2 ring-white/60 shrink-0"
                  style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}
                />
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PaletteSwitcher;
