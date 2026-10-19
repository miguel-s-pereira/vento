type AppHeaderProps = {
  location: string;
};

function AppHeader({ location }: AppHeaderProps) {
  return (
    <header className="bg-vento-bg p-4">
      <p className="text-xl font-bold text-vento-yellow">Vento</p>
      <p className="mt-1 text-sm text-vento-muted">{location}</p>
    </header>
  );
}

export default AppHeader;