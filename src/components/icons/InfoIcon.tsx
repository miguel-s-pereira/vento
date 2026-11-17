export type InfoIconProps = {
  size?: number;
};

function InfoIcon({ size = 14 }: InfoIconProps) {
  return (
    <span
      className="font-icons text-[#ffd447] font-normal tracking-normal leading-none shrink-0"
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      info
    </span>
  );
}

export default InfoIcon;
