type AppHeaderProps = {
  location: string;
};

function AppHeader({ location }: AppHeaderProps) {
  return (
    <header className="bg-vento-bg p-4">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <p className="text-xl font-bold text-vento-yellow">Vento</p>
        <p className="text-sm font-medium text-vento-text">Mapa cultural</p>
      </div>

      <p className="mt-1 text-sm text-vento-muted">{location}</p>
    </header>
  );
}

export default AppHeader;
