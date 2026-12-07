import type { FAQ } from '@/components/faqs';

type LocalContent = { image: string; imageAlt: string; sections: [string, string][]; checklist: string[]; faqs: FAQ[]; guides: string[] };
export const localContent: Record<string, LocalContent> = {
  austin: {
    image: 'gallery-3', imageAlt: 'Tall residential windows from the Apex gallery',
    sections: [
      ['Window cleaning for your Austin property', 'Start by choosing interior glass, exterior glass or both. Include glass doors and large panes in your description, along with upper floors and any difficult access. If you are arranging work for a condominium or another shared building, explain the entry and parking requirements so suitability can be assessed before scheduling.'],
      ['Driveways, patios and walkways', 'For pressure washing, name each surface and its material. A concrete driveway, a stone patio and a painted surface need individual consideration. Mention size, slope, existing damage and persistent marks. Apex can discuss window and exterior surface work in one inquiry, with each service’s scope confirmed separately.'],
      ['A useful Austin quote starts with your location', 'Apex is based in Spicewood and travels to Austin properties. Share your city or ZIP code so coverage and scheduling can be confirmed. There is no Austin storefront or drop-in appointment location.\n\nIf access depends on a gate code, building manager or someone being home, note that an arrangement is needed. Share access credentials directly when scheduling, rather than in the public website form.'],
    ],
    checklist: ['City or ZIP code and your preferred service', 'Glass sides, floors or exterior surface material', 'Parking, building entry and access restrictions', 'Preferred timing, with availability confirmed by Apex'],
    faqs: [
      ['Do you clean windows throughout Austin?', 'Apex accepts Austin inquiries from its Spicewood base. Share your ZIP code and property details so coverage, access and availability can be confirmed before scheduling.'],
      ['Can I request cleaning for an apartment or condominium?', 'You can describe the property in your request. Building rules, height, parking and access need individual assessment; a request does not confirm that the work can be undertaken.'],
      ['Can I include a driveway with my windows?', 'Yes, include both in the inquiry. Describe the driveway material and condition, plus the windows you want cleaned, so the two scopes can be discussed clearly.'],
    ], guides: ['window-cleaning-cost', 'interior-vs-exterior-only'],
  },
  spicewood: {
    image: 'gallery-9', imageAlt: 'Expansive residential glazing from the Apex gallery',
    sections: [
      ['Window cleaning from Apex’s home base', 'Brett’s business is based in Spicewood, with 8 years in business. Request the glass care that matters to you: exterior windows, interior windows, patio doors or both sides of a larger glazed area. Describe the parts of your view that need attention rather than assuming every window needs the same work.'],
      ['Plan around access to your home', 'Mention long driveways, gates, sloping ground, decks or other access details when they apply to your property. Upper windows and large panes need assessment before a visit is confirmed. For interior work, discuss room access, pets and items near the windows.\n\nYour initial request only needs your city or ZIP, contact information and a short description. Any private access instructions can be arranged directly with Apex later.'],
      ['Add exterior surface care to the conversation', 'If a patio, walkway or driveway also needs cleaning, describe the material and visible buildup in the same request. Screens, tracks and persistent window spots are separate items to discuss. This helps Apex define the work and estimate without assuming a package or discount.'],
    ],
    checklist: ['Interior, exterior or both sides of the glass', 'Gates, ground level changes or upper windows', 'Screens, tracks or persistent spots to discuss', 'Any patios, driveways or paths you want assessed'],
    faqs: [
      ['Is Apex based in Spicewood?', 'Yes. Apex is based in Spicewood and serves surrounding Lake Travis communities and Austin. Service takes place at the agreed property; there is no public storefront.'],
      ['How do quotes work in Spicewood?', 'Free on-site estimates are available. Final pricing is confirmed after a property visit. Share your service and property details or call (512) 825-1484. Work and appointment timing are confirmed separately.'],
      ['Do I need an exact window count?', 'An approximate description is enough to start. Mention large panes, glass doors and height or access concerns. Apex may ask for more details before confirming the estimate.'],
    ], guides: ['how-often-clean-windows', 'screens-tracks-and-glass'],
  },
  lakeway: {
    image: 'gallery-1', imageAlt: 'Wraparound architectural glass from the Apex gallery',
    sections: [
      ['Give large windows a clear scope', 'Apex serves Lakeway as part of its Lake Travis coverage. If your home has wide picture windows, corner glass or multiple levels, describe those features alongside the sides you want cleaned. Size and access help define the job more clearly than a window count alone.'],
      ['Balconies, decks and interior access', 'Mention any glass above a balcony, stairwell or sloping ground. Explain access from inside and outside, including doors that lead to the work area. Do not climb to measure high panes for the quote.\n\nFor interior cleaning, discuss furniture, delicate items and room access. For exterior work, mention gates and nearby planting. The estimate should identify the areas included and any limits before you book.'],
      ['Patio care alongside your view', 'If the patio or paths also need attention, share their material and condition. Explore the original patio and stone-cleaning comparisons on our pressure-washing page for examples of Apex’s exterior work.'],
    ],
    checklist: ['Large panes, glass doors and the sides to clean', 'Number of levels and difficult access', 'Any coatings or manufacturer care guidance', 'Patio or walkway material if requesting exterior care'],
    faqs: [
      ['Can Apex assess high or architectural windows in Lakeway?', 'Yes, describe the windows and access in your inquiry. Height, layout and safe access must be reviewed before work is confirmed; not every high-access job can be assumed suitable.'],
      ['Can I request exterior-only cleaning?', 'Yes. Ask for exterior glass only if that matches your needs, or include the inside. List screens, tracks and persistent spotting separately.'],
      ['Are appointments automatically booked online?', 'No. The form requests an estimate. Apex will discuss the scope and confirm availability directly before an appointment is agreed.'],
    ], guides: ['architectural-window-cleaning', 'interior-vs-exterior-only'],
  },
  'bee-cave': {
    image: 'gallery-4', imageAlt: 'Glass patio doors from the Apex gallery',
    sections: [
      ['Choose glass care and exterior cleaning together', 'For a Bee Cave home that needs attention inside and out, include the windows, patio and driveway in one inquiry. Describe each separately so Apex can explain the appropriate scope. Asking about several services does not imply a package price or bundle discount.'],
      ['Decide what belongs in the first visit', 'If the glass is your priority, choose interior, exterior or both sides and list any screens or tracks you want discussed. If the outdoor surfaces are the main concern, identify their material, approximate size and visible buildup. Persistent marks and delicate surfaces require individual assessment.\n\nA clear list helps distinguish the work you want now from optional additions. Ask how cleaning around the windows and outdoor spaces should be sequenced before arranging separate appointments.'],
      ['Confirm preparation before scheduling', 'Mention gate access, patio furniture, pets and anything that needs special care near the work. Ask what should be moved and who will handle it. Share your city or ZIP and preferred timing; coverage, suitability and the appointment are confirmed directly with Apex.'],
    ],
    checklist: ['Windows, patio, driveway or multiple services', 'Glass sides and any optional screen or track work', 'Surface materials, condition and approximate size', 'Access and preparation questions for the visit'],
    faqs: [
      ['Can I ask for windows and pressure washing in Bee Cave?', 'Yes, describe both in one request. Each surface needs its own scope and suitability review. Scheduling and pricing are confirmed directly; no automatic discount is advertised.'],
      ['What should I say about a stone patio?', 'Mention the material, condition, loose joints, coatings, nearby planting and any persistent marks you can see. Apex will discuss suitability and preparation before work is agreed.'],
      ['How can I compare a combined estimate?', 'Ask which windows, sides and exterior surfaces are included, and which additions are optional. Compare the same scope rather than totals that cover different work.'],
    ], guides: ['window-cleaning-cost', 'choose-window-cleaner'],
  },
};
