// React import omitted to comply with unused imports rules

interface LiveProjectButtonProps {
  onClick?: () => void;
  href?: string;
}

export default function LiveProjectButton({ onClick, href }: LiveProjectButtonProps) {
  const content = (
    <span className="inline-block select-none">
      Live Project
    </span>
  );

  const className = "inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest transition-all duration-300 hover:bg-[#D7E2EA]/10 active:scale-95 px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base cursor-pointer";

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={className}>
      {content}
    </button>
  );
}
