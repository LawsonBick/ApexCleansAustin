import { articles, type Article } from '@/lib/articles';
import { origin, business, sharePhoto } from '@/lib/site';
import { CTA, Schema } from './site';
import { quoteServices } from '@/lib/quote-context';

export function ArticlePage({ article }: { article: Article }) {
  const serviceLinks = article.service === 'multiple-services' ? ['window-cleaning', 'solar-panel-cleaning'] as const : [article.service];
  return <article className="wrap page-content article-page">
    <header className="page-hero">
      <p className="eyebrow">Home care journal · {article.category}</p>
      <h1 className="journal-title">{article.title}</h1><p>{article.description}</p>
      <p className="article-byline">By <a href="/about">Apex Window Cleaning</a> · Updated <time dateTime={article.updatedAt}>December 6, 2026</time></p>
    </header>
    <div className="prose">
      <aside className="article-summary" aria-label="Key points"><h2>Before you request a quote</h2><ul>{article.summary.map(point => <li key={point}>{point}</li>)}</ul></aside>
      {article.comparison && <div className="scope-table" tabIndex={0} role="region" aria-label="Cleaning scope comparison"><table><caption>Compare the work included</caption><thead><tr>{article.comparison.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{article.comparison.rows.map(row => <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th scope="row" key={i}>{cell}</th> : <td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>}
      {article.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2>{body.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}
      <section className="article-next"><h2>Talk through your home’s needs.</h2><p>Based in Spicewood, Apex serves Austin and the Lake Travis area. Share your city and a few details to discuss a free estimate.</p><CTA placement="article" service={article.service} /><div className="related-links">{serviceLinks.map(slug => <a key={slug} href={'/services/' + slug}>{quoteServices[slug]} services</a>)}<a href="/service-areas">Check service coverage</a></div></section>
      <nav className="related-guides" aria-label="Related home care guides"><h2>Related guides</h2><ul>{article.related.map(slug => {const related = articles.find(item => item.slug === slug);return related && <li key={slug}><a href={'/blog/' + slug}>{related.title}</a></li>;})}</ul><a href="/blog">All home care guides</a></nav>
    </div>
    <Schema data={{ '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${origin}/blog/${article.slug}#article`, headline: article.title, description: article.description, mainEntityOfPage: `${origin}/blog/${article.slug}`, dateModified: article.updatedAt, inLanguage: 'en-US', author: { '@type': 'Organization', name: business.name, url: origin + '/about' }, publisher: { '@id': origin + '/#business' }, image: sharePhoto.url }} />
  </article>;
}
