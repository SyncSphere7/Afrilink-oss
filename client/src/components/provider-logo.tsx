import { cn } from "@/lib/utils";

const PROVIDER_LOGOS: Record<string, {
  name: string;
  shortName: string;
  bg: string;
  text: string;
  border?: string;
  svg?: () => JSX.Element;
}> = {
  mtn: {
    name: "MTN MoMo",
    shortName: "MTN",
    bg: "bg-[#FFC700]",
    text: "text-[#003C71]",
    svg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <rect width="40" height="40" rx="8" fill="#FFC700" />
        <text x="20" y="24" textAnchor="middle" fill="#003C71" fontWeight="800" fontSize="12" fontFamily="system-ui, sans-serif">MTN</text>
      </svg>
    ),
  },
  mpesa: {
    name: "M-Pesa",
    shortName: "M-P",
    bg: "bg-[#00a651]",
    text: "text-white",
    svg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <rect width="40" height="40" rx="8" fill="#00a651" />
        <text x="20" y="17" textAnchor="middle" fill="white" fontWeight="800" fontSize="9" fontFamily="system-ui, sans-serif">M</text>
        <text x="20" y="30" textAnchor="middle" fill="white" fontWeight="700" fontSize="8" fontFamily="system-ui, sans-serif">PESA</text>
      </svg>
    ),
  },
  airtel: {
    name: "Airtel Money",
    shortName: "Air",
    bg: "bg-[#e40000]",
    text: "text-white",
    svg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <rect width="40" height="40" rx="8" fill="#e40000" />
        <path d="M13 28 C13 18, 20 12, 27 12" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M16 28 C16 21, 21 16, 27 16" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M19 28 C19 24, 22 20, 27 20" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  orange: {
    name: "Orange Money",
    shortName: "Org",
    bg: "bg-[#f96b02]",
    text: "text-white",
    svg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <rect width="40" height="40" rx="8" fill="#f96b02" />
        <circle cx="20" cy="18" r="8" fill="white" />
        <rect x="10" y="28" width="20" height="4" rx="2" fill="white" opacity="0.8" />
      </svg>
    ),
  },
  vodacom: {
    name: "Vodacom",
    shortName: "Vod",
    bg: "bg-[#e60000]",
    text: "text-white",
    svg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <rect width="40" height="40" rx="8" fill="#e60000" />
        <circle cx="20" cy="19" r="5" fill="none" stroke="white" strokeWidth="2.5" />
        <text x="20" y="33" textAnchor="middle" fill="white" fontWeight="700" fontSize="6" fontFamily="system-ui, sans-serif">VODACOM</text>
      </svg>
    ),
  },
  wave: {
    name: "Wave",
    shortName: "Wav",
    bg: "bg-[#1a56db]",
    text: "text-white",
    svg: () => (
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <rect width="40" height="40" rx="8" fill="#1a56db" />
        <path d="M8 22 Q14 14, 20 22 Q26 30, 32 22" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M8 16 Q14 8, 20 16 Q26 24, 32 16" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
};

interface ProviderLogoProps {
  provider: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showName?: boolean;
}

const sizeMap = {
  sm: "w-6 h-6",
  md: "w-8 h-8",
  lg: "w-10 h-10",
  xl: "w-14 h-14",
};

export function ProviderLogo({ provider, size = "md", className, showName = false }: ProviderLogoProps) {
  const config = PROVIDER_LOGOS[provider];
  if (!config) return null;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className={cn("rounded-lg overflow-hidden flex-shrink-0", sizeMap[size])} data-testid={`logo-${provider}`}>
        {config.svg ? config.svg() : (
          <div className={cn("w-full h-full flex items-center justify-center font-bold text-xs", config.bg, config.text)}>
            {config.shortName}
          </div>
        )}
      </div>
      {showName && <span className="font-medium text-sm">{config.name}</span>}
    </div>
  );
}

export function ProviderLogoBadge({ provider, className }: { provider: string; className?: string }) {
  const config = PROVIDER_LOGOS[provider];
  if (!config) return null;

  return (
    <div className={cn("inline-flex items-center gap-1.5 px-2 py-1 rounded-md border border-border bg-card", className)}>
      <div className="w-4 h-4 rounded overflow-hidden flex-shrink-0">
        {config.svg ? config.svg() : (
          <div className={cn("w-full h-full flex items-center justify-center font-bold text-[6px]", config.bg, config.text)}>
            {config.shortName}
          </div>
        )}
      </div>
      <span className="text-xs font-medium">{config.name}</span>
    </div>
  );
}

export { PROVIDER_LOGOS };
