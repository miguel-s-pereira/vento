function RadarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className="size-[18px] shrink-0"
      fill="none"
    >
      <circle cx="12" cy="12" r="10" stroke="#ffd447" />

      <circle cx="12" cy="12" r="7" stroke="#ffd447" />

      <line x1={12} y1={12} x2={20} y2={6} stroke="#ffd447" />
    </svg>
  );
}

export default RadarIcon;
