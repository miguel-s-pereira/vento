export type BookmarkIconProps = {
  size?: number;
};

function BookmarkIcon({ size = 22 }: BookmarkIconProps) {
  return (
    <span
      className="font-icons font-normal tracking-normal leading-none"
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      bookmark_border
    </span>
  );
}

export default BookmarkIcon;
