import { Plus } from 'lucide-react';

export type FAQ = readonly [string, string];

// Native disclosure keeps every answer in the server HTML and works without JS.
export function FAQs({ items }: { items: readonly FAQ[] }) {
  return <div className="faq-list">
    {items.map(([question, answer]) => <details className="faq-item" key={question}>
      <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
      <div className="faq-answer"><p>{answer}</p></div>
    </details>)}
  </div>;
}
