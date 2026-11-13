export type MapIconProps = {
  size?: number;
};

function MapIcon({ size = 16 }: MapIconProps) {
  return (
    <span
      className="font-icons font-normal tracking-normal leading-none"
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      map
    </span>
  );
}

export default MapIcon;
