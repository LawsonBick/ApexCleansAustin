import { Check, MapPin, Phone, Mail } from 'lucide-react';
import { QuoteForm } from './quote-form';
import { businessHours } from '@/lib/site';
import { WindowPricing } from './window-pricing';
import { GoogleRating } from './reviews';

export function ContactPage() {
  return <section className="wrap contact-layout" aria-labelledby="contact-title">
    <div className="contact-heading">
      <p className="eyebrow">Apex Window Cleaning</p>
      <h1 id="contact-title">Get a free window cleaning or pressure washing quote.</h1>
      <p>Tell us what needs cleaning and where. Free on-site estimates are available. Final pricing is confirmed after a property visit.</p>
      <ul className="contact-trust"><li><Check size={16} />8 years in business</li><li><MapPin size={16} />Based in Spicewood</li></ul>
    </div>
    <div className="contact-form" id="quote"><QuoteForm compact readQuery /></div>
    <aside className="contact-details" aria-label="Contact Apex">
      <h2>Talk with Apex.</h2>
      <a className="contact-direct" href="tel:+15128251484"><Phone size={20} />(512) 825-1484</a>
      <a className="contact-direct" href="mailto:apexwood01@gmail.com"><Mail size={20} />apexwood01@gmail.com</a>
      <p>{businessHours.display}</p>
      <GoogleRating />
      <WindowPricing compact/>
      <h3>What happens next?</h3>
      <p>Apex will use your preferred contact method to arrange an on-site estimate. Brett visits the property before confirming the scope and final price. A quote request does not book an appointment.</p>
      <p>Serving <a href="/service-areas/spicewood">Spicewood</a>, <a href="/service-areas/lakeway">Lakeway</a>, <a href="/service-areas/bee-cave">Bee Cave</a>, <a href="/service-areas/austin">Austin</a> and <a href="/service-areas">surrounding communities</a>. Coverage and scheduling are confirmed for your property.</p>
      <a className="text-link" href="/reviews">Read customer experiences ↗</a>
    </aside>
  </section>;
}
