import type { SVGProps } from 'react';

export function WhatsAppIcon({ className = 'w-4 h-4', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.766.462 3.49 1.339 5.01L2 22l5.095-1.336a9.978 9.978 0 0 0 4.936 1.298h.004c5.524 0 10.019-4.494 10.019-10.019A9.96 9.96 0 0 0 19.12 4.93 9.947 9.947 0 0 0 12.031 2Zm5.829 14.132c-.246.693-1.432 1.326-1.99 1.409-.51.076-1.155.109-1.863-.117-.43-.137-.98-.319-1.687-.625-2.969-1.281-4.907-4.273-5.056-4.472-.148-.198-1.206-1.606-1.206-3.063 0-1.458.763-2.174 1.034-2.471.271-.296.592-.37.789-.37.197 0 .394.002.567.01.182.009.426-.069.667.508.246.593.838 2.05.912 2.198.074.148.123.321.025.519-.099.198-.148.321-.296.494-.148.173-.311.386-.444.518-.148.148-.302.309-.13.606.173.296.768 1.267 1.649 2.053 1.132 1.01 2.087 1.323 2.383 1.471.296.148.469.124.642-.074.173-.197.74-.864.937-1.16.197-.297.394-.247.666-.148.271.099 1.726.815 2.022.963.296.148.493.222.567.346.074.124.074.716-.172 1.409Z" />
    </svg>
  );
}

export function ZariDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#C5A059]/80" />
      <svg className="w-3.5 h-3.5 text-[#C5A059]" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 0.5L10.3 5.7L15.5 8L10.3 10.3L8 15.5L5.7 10.3L0.5 8L5.7 5.7L8 0.5Z" />
      </svg>
      <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#C5A059]/80" />
    </div>
  );
}
