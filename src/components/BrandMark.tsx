function BrandMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className="size-8 shrink-0"
    >
      <circle
        cx="20"
        cy="20"
        r="19"
        fill="#1f1f23"
        stroke="#343538"
      />

      <circle
        cx="20"
        cy="20"
        r="12"
        fill="none"
        stroke="#ffd447"
        strokeDasharray="1 3"
      />

      <circle cx="20" cy="20" r="6" fill="#ffd447" />
      <circle cx="20" cy="20" r="2" fill="#121316" />

      <path
        d="M20 10v3M20 27v3M10 20h3M27 20h3"
        stroke="#ffd447"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default BrandMark;