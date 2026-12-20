import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FileText } from 'lucide-react';

import { buildPageMetadata } from '@/lib/seo';
import { POLICY_EFFECTIVE_DATE, SITE_HOST } from '@/lib/legal';

export const metadata: Metadata = buildPageMetadata({
  title: 'Disclaimer',
  description:
    'Disclaimer for GamersPulse covering editorial content, accuracy, and external links.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Breadcrumbs items={[{ label: 'Disclaimer' }]} />

      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-2 py-0.5 kicker bg-accent-tint text-accent-hover border border-accent/30 mb-3">
          <FileText className="w-3.5 h-3.5" />
          <span>Disclaimer</span>
        </div>
        <h1 className="font-serif text-[32px] md:text-display-hero font-semibold text-ink tracking-tight leading-[1.1] mb-4">
          Disclaimer
        </h1>
        <p className="text-sm sm:text-base text-ink-muted max-w-2xl leading-relaxed">
          Last updated: <strong>{POLICY_EFFECTIVE_DATE}</strong> • Domain:{' '}
          <strong>{SITE_HOST}</strong>
        </p>
      </div>

      <div className="bg-white rounded-lg border border-surface-border p-6 sm:p-10 space-y-8 text-ink-muted leading-relaxed text-base">
        <section>
          <h2 className="font-serif text-headline-sm font-medium text-ink mb-3">1. General Information</h2>
          <p>
            The information provided on GamersPulse is for general informational and educational purposes only. While we strive to keep the information accurate and up to date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-headline-sm font-medium text-ink mb-3">2. External Links</h2>
          <p>
            Through this website, you may be able to link to other websites that are not under the control of GamersPulse. We have no control over the nature, content, and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-headline-sm font-medium text-ink mb-3">3. Professional Advice</h2>
          <p>
            The content on GamersPulse does not constitute professional advice. Any reliance you place on such information is therefore strictly at your own risk.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-headline-sm font-medium text-ink mb-3">4. Limitation of Liability</h2>
          <p>
            In no event will GamersPulse be liable for any loss or damage, including without limitation indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-headline-sm font-medium text-ink mb-3">5. Product Recommendations and Affiliate Relationships</h2>
          <p>
            GamersPulse may mention hardware, software, games, or services. Mention of a product does
            not constitute an endorsement or recommendation. We do not currently participate in
            affiliate marketing programs. If we ever do, any affiliate relationship will be clearly
            disclosed on the page where it appears, and affiliate partnerships will not influence our
            buying advice or editorial conclusions.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-headline-sm font-medium text-ink mb-3">6. Contact</h2>
          <p>
            If you have any questions about this Disclaimer, please contact us via our <Link href="/contact" className="text-accent hover:text-accent-hover">contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
