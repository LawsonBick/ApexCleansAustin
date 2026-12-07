import { localContent } from '@/lib/local-content';
import { articles, areas } from '@/lib/content';
import { services } from '@/lib/site';
import { quoteHref } from '@/lib/quote-context';
import { Photo, CTA, FAQSection } from './site';

export function LocalDetails({ area }: { area: typeof areas[number] }) {
  const local = localContent[area.slug];
  return <>
    <section className="wrap page-content split-content local-intro">
      <div className="prose"><h2>{area.focus}</h2><p>{area.body}</p>
        <h2>Choose your service in {area.name}</h2>
        <div className="local-services">{services.map(service => <div key={service.slug}><h3><a href={'/services/' + service.slug}>{service.name}</a></h3><p>{service.slug === 'window-cleaning' ? 'Interior glass, exterior glass or both. Discuss screens, tracks and persistent spots separately.' : service.slug === 'pressure-washing' ? 'Driveways, patios and walkways, with material and condition assessed before work is agreed.' : 'Residential panels, with installation requirements and access reviewed first.'}</p><a data-quote="local-service" href={quoteHref({service:service.slug,city:area.slug})}>Request {service.name.toLowerCase()} in {area.name} ↗</a></div>)}</div>
      </div>
      <figure><Photo name={local?.image || 'gallery-9'} alt={local?.imageAlt || 'Architectural glass from the Apex gallery'} priority/><figcaption className="small-copy">From the Apex project gallery.</figcaption></figure>
    </section>
    {local && <><section className="wrap page-content local-detail-grid"><div className="prose">{local.sections.map(([heading,body]) => <section key={heading}><h2>{heading}</h2>{body.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}</div><aside className="local-checklist"><h2>For your {area.name} quote</h2><ul>{local.checklist.map(item => <li key={item}>{item}</li>)}</ul><CTA placement="area-checklist" city={area.slug}/><h3>Plan the right scope</h3><ul>{local.guides.map(slug => {const guide=articles.find(article => article.slug===slug);return guide && <li key={slug}><a href={'/blog/'+slug}>{guide.title}</a></li>;})}</ul></aside></section><FAQSection items={local.faqs}/></>}
    <nav className="wrap page-content nearby-links" aria-label="Nearby service areas"><h2>Explore coverage around Lake Travis</h2><div className="related-links">{areas.filter(item => ['austin','lakeway','bee-cave','spicewood'].includes(item.slug) && item.slug !== area.slug).map(item => <a key={item.slug} href={'/service-areas/'+item.slug}>{item.name}</a>)}<a href="/service-areas">All service areas</a></div></nav>
  </>;
}
