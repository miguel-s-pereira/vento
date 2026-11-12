export type CloseIconProps = {
  size?: number;
};

function CloseIcon({ size = 20 }: CloseIconProps) {
  return (
    <span
      className="font-icons font-normal tracking-normal leading-none"
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      close
    </span>
  );
}

export default CloseIcon;
