import React from "react";

const AnimatedBackground = () => {
  return (
    <div aria-hidden="true" className="app-bg">
      <span className="orb orb-1" />
      <span className="orb orb-2" />
      <span className="orb orb-3" />
      <span className="orb orb-4" />
      <div className="grid-overlay" />
    </div>
  );
};

export default AnimatedBackground;
