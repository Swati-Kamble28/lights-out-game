// src/components/Light.jsx

import React from "react";

export default function Light({ isLit, onClick }) {   // << DEFAULT EXPORT
  const className = isLit ? "light light-on" : "light light-off";
  return <button className={className} onClick={onClick}></button>;
}
