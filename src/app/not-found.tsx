import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="container-px flex min-h-[70svh] items-center pt-28">
      <div className="max-w-xl">
        <span className="kicker">
          <span className="section-index text-muted">404</span>
          <span className="h-px w-5 bg-accent/50" aria-hidden />
          Page not found
        </span>
        <h1 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl">
          This page drifted out of range.
        </h1>
        <p className="mt-5 max-w-prose leading-relaxed text-muted">
          The page you're looking for doesn't exist or has moved. Let's get you back home.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Button href="/" arrow>
            Back to Home
          </Button>
          <Link href="/contact" className="link-underline text-sm font-medium">
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}
