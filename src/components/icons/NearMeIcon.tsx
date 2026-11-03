export type NearMeIconProps = {
  size?: number;
};

function NearMeIcon({ size = 14 }: NearMeIconProps) {
  return (
    <span
      className="font-icons text-[#ffd447] font-normal tracking-normal leading-none"
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      near_me
    </span>
  );
}

export default NearMeIcon;
