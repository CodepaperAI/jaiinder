import { Reveal } from '@/components/ui/Reveal';

const items = [
  'Certified · Control4 · Lutron · Crestron',
  'Design-led integration',
  'Serving the GTA',
];

/** Quiet trust row — small muted text separated by hairline dividers. No pills. */
export function TrustStrip() {
  return (
    <div className="border-b border-hairline bg-bone">
      <Reveal className="container-px flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5 sm:py-6">
        {items.map((item, i) => (
          <div key={item} className="flex items-center gap-8">
            {i > 0 && <span className="hidden h-3 w-px bg-hairline sm:block" aria-hidden />}
            <span className="text-[0.8rem] font-medium uppercase tracking-[0.16em] text-muted">
              {item}
            </span>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
