export default function BrandLogo({ variant = "dark" }) {
  const isLight = variant === "light";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-sm transition-transform duration-200 ${
          isLight
            ? "bg-sky-400/15 ring-1 ring-sky-300/30"
            : "bg-gradient-to-br from-[#0B1F3A] to-[#1D4ED8] ring-1 ring-[#0B1F3A]/10"
        }`}
        aria-hidden="true"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="4"
            y="3"
            width="16"
            height="18"
            rx="3.5"
            stroke={isLight ? "#7DD3FC" : "#FFFFFF"}
            strokeWidth="1.8"
          />
          <path
            d="M8 8H16"
            stroke={isLight ? "#BAE6FD" : "#93C5FD"}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="8.5" cy="12.5" r="1.2" fill="#FFFFFF" />
          <circle cx="12" cy="12.5" r="1.2" fill="#FFFFFF" />
          <circle
            cx="15.5"
            cy="12.5"
            r="1.2"
            fill={isLight ? "#38BDF8" : "#93C5FD"}
          />
          <circle cx="8.5" cy="16.5" r="1.2" fill="#FFFFFF" />
          <path
            d="M11.5 16.5H16"
            stroke={isLight ? "#38BDF8" : "#93C5FD"}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-lg font-bold tracking-tight ${
            isLight ? "text-white" : "text-[#0B1F3A]"
          }`}
        >
          Pay<span className={isLight ? "text-sky-300" : "text-blue-600"}>Calcify</span>
        </span>
      </span>
    </span>
  );
}
