export type TuneIconProps = {
  size?: number;
};

function TuneIcon({ size = 20 }: TuneIconProps) {
  return (
    <span
      className="font-icons font-normal tracking-normal leading-none shrink-0"
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      tune
    </span>
  );
}

export default TuneIcon;
