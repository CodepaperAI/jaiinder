import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * SmartAura wordmark + uploaded aura logo mark. The mark is the brand SVG
 * in /public; the wordmark inherits the current text color (navy-charcoal on
 * bone, bone on dark scrims).
 */
export function Logo({
  className,
  onClick,
  tone = 'ink',
}: {
  className?: string;
  onClick?: () => void;
  tone?: 'ink' | 'bone';
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="SmartAura — home"
      className={cn(
        'group inline-flex items-center gap-2.5',
        tone === 'bone' ? 'text-bone' : 'text-ink',
        className,
      )}
    >
      <Image
        src="/smartaura-logo.svg"
        alt=""
        width={44}
        height={44}
        priority
        unoptimized
        className="h-11 w-11 rounded-md ring-1 ring-hairline/60"
      />
      <span className="font-display text-[1.15rem] font-medium tracking-tight">
        SmartAura
      </span>
    </Link>
  );
}
