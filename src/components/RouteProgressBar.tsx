interface RouteProgressBarProps {
  transitionKey: number;
}

export function RouteProgressBar({ transitionKey }: RouteProgressBarProps) {
  if (transitionKey <= 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] overflow-hidden"
    >
      <div
        key={transitionKey}
        className="route-progress-active h-full w-full bg-gradient-to-r from-blue-600 via-sky-300 to-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.85)]"
      />
    </div>
  );
}
