export default function WolfiesDenLoading() {
  return (
    <div
      className="wolf-theme fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black text-white"
      role="status"
      aria-label="Loading Wolfi's Den"
    >
      <div className="relative flex items-center justify-center">
        <div className="h-28 w-28 animate-spin rounded-full border-2 border-[#8B0000]/25 border-t-[#8B0000]" />
        <img
          src="/wolfi's-icon.png"
          alt="Wolfi's Den"
          className="absolute h-14 w-14 rounded-full object-contain"
        />
      </div>
      <img
        src="/wolfi's-den-logo.png"
        alt="Wolfi's Den"
        className="mt-6 h-12 w-auto object-contain sm:h-14"
      />
      <p className="mt-2 font-wolf-body text-[10px] font-bold tracking-[0.3em] text-[#808080] uppercase">
        Rooftop · Coffee · Music
      </p>
    </div>
  );
}
