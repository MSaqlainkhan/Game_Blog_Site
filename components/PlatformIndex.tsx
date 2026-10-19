import { Breadcrumbs } from '@/components/Breadcrumbs';
import type { PlatformIndexData } from '@/lib/platforms';

export function PlatformIndex({
  platform,
  path,
  title,
  description,
  headingId,
}: PlatformIndexData) {
  return (
    <div className="editorial-container py-8 md:py-10">
      <Breadcrumbs items={[{ label: title }]} />
      <header className="border-b border-surface-border pb-6">
        <h1 className="font-serif text-headline-lg font-semibold tracking-tight text-ink md:text-display-hero">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-body-default leading-relaxed text-ink-muted">
          {description}
        </p>
      </header>
      <div className="mt-10 text-ink-muted">
        <p>Platform content is not available.</p>
      </div>
    </div>
  );
}
