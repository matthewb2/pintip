export function PinTipLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 2C10.477 2 6 6.477 6 12c0 7.5 10 18 10 18s10-10.5 10-18c0-5.523-4.477-10-10-10Z"
          className="fill-emerald-500"
        />
        <circle cx="16" cy="12" r="5.5" className="fill-white" />
        <circle cx="16" cy="12" r="3.5" className="fill-amber-400" />
        <path
          d="M16 9.5v5M14 12h4"
          stroke="white"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex items-baseline gap-1.5">
        <span className="text-[1.35rem] font-extrabold tracking-tight text-slate-900">PinTip</span>
        <span className="text-sm font-bold text-emerald-600">핀팁</span>
      </div>
    </div>
  );
}
