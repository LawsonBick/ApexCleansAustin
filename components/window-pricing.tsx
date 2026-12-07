import { ArrowUpRight } from 'lucide-react';
import { windowPricing } from '@/lib/site';
import { quoteHref } from '@/lib/quote-context';

export function WindowPricing({ compact = false }: { compact?: boolean }) {
  if (compact) return <div className="pricing-compact"><h3>Window-cleaning starting prices</h3><p>One-story homes from <strong>${windowPricing.oneStory}</strong> · Two-story homes from <strong>${windowPricing.twoStory}</strong></p><p>{windowPricing.note}</p></div>;
  return <section className="section wrap window-pricing" aria-labelledby="pricing-title">
    <div><p className="eyebrow">Plan your window cleaning</p><h2 id="pricing-title">A clear starting point.</h2><p>Residential window-cleaning starting prices. Request a free on-site estimate for your home.</p></div>
    <div className="pricing-options"><div><h3>One-story home</h3><p>From <strong>${windowPricing.oneStory}</strong></p></div><div><h3>Two-story home</h3><p>From <strong>${windowPricing.twoStory}</strong></p></div></div>
    <div className="pricing-note"><p>{windowPricing.note} Screens, tracks, persistent spots and other services should be discussed separately.</p><a className="btn" data-quote="window-pricing" href={quoteHref({service:'window-cleaning'})}>Request an On-site Quote <ArrowUpRight size={18}/></a><a className="text-link" href="/blog/window-cleaning-cost">What affects your estimate? ↗</a></div>
  </section>;
}
