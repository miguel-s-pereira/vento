export type ShareIconProps = {
  size?: number;
};

function ShareIcon({ size = 20 }: ShareIconProps) {
  return (
    <span
      className="font-icons font-normal tracking-normal leading-none"
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      share
    </span>
  );
}

export default ShareIcon;
