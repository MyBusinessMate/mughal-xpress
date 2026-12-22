export default function MughalXpressLoading() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black text-[#EDE0CB]"
      role="status"
      aria-label="Loading Mughal Xpress"
    >
      <div className="relative flex items-center justify-center">
        <div className="h-28 w-28 animate-spin rounded-full border-2 border-[#D4AF37]/25 border-t-[#F30805]" />
        <img
          src="/mughal-xpress-logo.jpeg"
          alt="Mughal Xpress"
          className="absolute h-20 w-20 rounded-full object-cover"
        />
      </div>
      <p className="mt-6 font-display text-3xl font-bold tracking-wider text-[#F30805] sm:text-4xl">
        Mughal Xpress
      </p>
      <p className="mt-2 font-sans text-[10px] font-bold tracking-[0.3em] text-[#D4AF37] uppercase">
        Feel The Authentic
      </p>
    </div>
  );
}
